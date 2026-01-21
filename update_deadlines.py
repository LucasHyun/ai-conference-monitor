import requests
import yaml
import json
import os
from datetime import datetime
import sys

# Configuration
GITHUB_API_URL = "https://api.github.com/repos/huggingface/ai-deadlines/contents/src/data/conferences"
OUTPUT_FILE = os.path.join("ai_deadline_monitor", "data.js")

# Static Landmark/Desc Database (to enrich the crawled data)
ENRICHMENT_DB = {
    "CVPR": {"landmark": "Red Rocks Amphitheatre", "desc": "Computer Vision & Pattern Recognition"},
    "ICCV": {"landmark": "Eiffel Tower", "desc": "Intl. Conf. on Computer Vision"}, # Example
    "ECCV": {"landmark": "Turning Torso", "desc": "European Conf. on Computer Vision"},
    "NeurIPS": {"landmark": "Convention Center", "desc": "Neural Info. Processing Systems"},
    "ICML": {"landmark": "Convention Center", "desc": "Intl. Conf. on Machine Learning"},
    "ICLR": {"landmark": "Christ the Redeemer", "desc": "Intl. Conf. on Learning Representations"},
    "AAAI": {"landmark": "Marina Bay Sands", "desc": "Assoc. for the Advancement of AI"},
    "IJCAI": {"landmark": "Oriental Pearl Tower", "desc": "Intl. Joint Conf. on AI"},
    "ACL": {"landmark": "Balboa Park", "desc": "Comp. Linguistics"},
    "EMNLP": {"landmark": "Parliament", "desc": "Empirical Methods in NLP"},
    "NAACL": {"landmark": "Space Needle", "desc": "North American ACL"},
    "KDD": {"landmark": "Seongsan Ilchulbong", "desc": "Knowledge Discovery & Data Mining"},
    "SIGGRAPH": {"landmark": "Convention Center", "desc": "Computer Graphics"},
    "IROS": {"landmark": "Tokyo Tower", "desc": "Intelligent Robots and Systems"},
    "ICRA": {"landmark": "London Eye", "desc": "Robotics and Automation"},
    "UAI": {"landmark": "Rijksmuseum", "desc": "Uncertainty in AI"},
    "AISTATS": {"landmark": "Caves of Hercules", "desc": "AI & Statistics"},
    "COLT": {"landmark": "Balboa Park", "desc": "Computational Learning Theory"},
    "MICCAI": {"landmark": "Sheikh Zayed Mosque", "desc": "Medical Image Computing"},
}

def fetch_conferences():
    conferences = []
    # Create a map for acceptance rates
    acceptance_rates = fetch_acceptance_rates()
    
    # Manual Override/Augment for 2024-2025 (since scraped repo might be lagging)
    STATIC_RATES = {
        "NeurIPS": {"25": "24.5%", "24": "25.8%"},
        "ICML": {"25": "26.9%", "24": "27.5%"},
        "ICLR": {"25": "32.1%", "24": "30.8%"},
        "ACL": {"25": "20.3%", "24": "22.1%"}, # ACL 2024 (approx ~22%)
        "EMNLP": {"25": "22.2%", "24": "23.1%"}, # EMNLP 2024 (~23%)
        "ICCV": {"25": "24.2%"},
        "ECCV": {"24": "27.9%"}, # Biennial
        "CVPR": {"25": "22.1%", "24": "23.6%"},
        "AAAI": {"25": "23.4%", "24": "23.75%"},
        "IJCAI": {"24": "15.0%"} # Approx
    }

    # Merge Static into Scraped
    for conf, rates in STATIC_RATES.items():
        if conf not in acceptance_rates:
            acceptance_rates[conf] = {}
        for year, rate in rates.items():
            # Overwrite or add
            acceptance_rates[conf][year] = rate

    try:
        response = requests.get(GITHUB_API_URL)
        response.raise_for_status()
        items = response.json()

        for item in items:
            if item['type'] == 'file' and item['name'].endswith('.yml'):
                file_url = item['download_url']
                file_response = requests.get(file_url)
                file_response.raise_for_status()
                conf_data = yaml.safe_load(file_response.text)
                
                # Normalize to list
                if isinstance(conf_data, dict):
                    conf_data = [conf_data]
                elif not isinstance(conf_data, list):
                    continue

                for item in conf_data:
                    # Extract fields PER ITEM
                    short_title = item.get('title', '')
                    year = item.get('year', '')
                    full_name_raw = item.get('full_name', item.get('name', ''))
                    
                    # Construct Display Name: "CVPR 2026"
                    if short_title:
                        display_name = f"{short_title} {year}".strip()
                    else:
                        display_name = full_name_raw # Fallback

                    # Description: Full Name
                    desc = full_name_raw if full_name_raw != short_title else item.get('description', '')
                    
                    location = item.get('location', '')
                    if not location:
                        location = f"{item.get('city', '')}, {item.get('country', '')}".strip(', ')
                    
                    # Enrich from our static DB if missing
                    # Use the short title part (e.g. CVPR from CVPR 2026) as key
                    enrich_key = short_title if short_title else display_name.split(' ')[0]
                    enrich_data = ENRICHMENT_DB.get(enrich_key, {})
                    
                    landmark = item.get('landmark', enrich_data.get('landmark', ''))
                    
                    # If we have a scraped description/fullname, use it. If not, fallback to DB
                    if not desc or len(desc) < 5:
                        desc = enrich_data.get('desc', '')
                    
                    if not location or location == "TBD":
                         pass

                    # Process Deadlines
                    deadlines_list = []
                    
                    if 'deadlines' in item and item['deadlines']:
                        deadlines_list = item['deadlines']
                    elif 'deadline' in item and item['deadline']:
                        deadlines_list = [{
                            'type': 'Submission',
                            'date': item['deadline'],
                            'timezone': item.get('timezone', '')
                        }]
                    
                    if not deadlines_list:
                        continue

                    # Get historical acceptance rates (last 3 years)
                    acc_rates_str = ""
                    if enrich_key in acceptance_rates:
                        rates = acceptance_rates[enrich_key]
                        # Sort years descending
                        sorted_years = sorted(rates.keys(), reverse=True)
                        recent_years = sorted_years[:3]
                        acc_list = []
                        for y in recent_years:
                            acc_list.append(f"'{y}: {rates[y]}")
                        if acc_list:
                            acc_rates_str = " | ".join(acc_list)

                    for outcome in deadlines_list:
                        deadline_str = outcome.get('date')
                        if not deadline_str:
                            continue
                            
                        # Basic ISO conversion
                        iso_deadline = str(deadline_str).replace(' ', 'T')
                        if len(iso_deadline) == 10: 
                            iso_deadline += "T23:59:59"
                        
                        if not iso_deadline.endswith('Z') and '+' not in iso_deadline and '-' not in iso_deadline[-5:]:
                            iso_deadline += "Z" 
                            
                        conf_obj = {
                            "name": display_name,
                            "type": outcome.get('type', 'Submission'),
                            "deadline": iso_deadline,
                            "desc": desc,
                            "location": location,
                            "landmark": landmark,
                            "link": item.get('link', ''),
                            "acceptance_rates": acc_rates_str
                        }
                        conferences.append(conf_obj)

    except requests.exceptions.RequestException as e:
        print(f"Error fetching data: {e}")
    except yaml.YAMLError as e:
        print(f"Error parsing YAML: {e}")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
    return conferences

import re
def fetch_acceptance_rates():
    url = "https://raw.githubusercontent.com/lixin4ever/Conference-Acceptance-Rate/master/README.md"
    rates_map = {} # {'CVPR': {24: '23.6%', 23: ...}}
    try:
        response = requests.get(url)
        if response.status_code != 200:
            return {}
        
        lines = response.text.split('\n')
        # Regex to match: |CVPR'24 | 23.6% ...
        # Handling variations like | CVPR '24 | ... or |CVPR'24|...
        # Also handles NAACL-HLT
        pattern = re.compile(r"\|\s*([A-Za-z0-9-]+)\s*'\s*(\d{2})\s*\|\s*([\d.]+%.*?)\s*\|")
        
        # simpler pattern for the rate part: just get the percentage
        # Or sometimes format is | Conference | Long Paper | Short Paper |
        # We generally want the first percentage we see if there are multiple columns?
        # The robust way is to just grab the cell content.
        
        for line in lines:
            line = line.strip()
            if not line.startswith('|'):
                continue
            
            # Simple split by |
            parts = [p.strip() for p in line.split('|') if p.strip()]
            if len(parts) < 2:
                continue
                
            conf_year_cell = parts[0] # e.g. CVPR'24
             # Parse '24 from CVPR'24
            match = re.search(r"([A-Za-z0-9-]+)\s*'\s*(\d{2})", conf_year_cell)
            if not match:
                continue
            
            name = match.group(1).upper() # CVPR
            year = match.group(2) # 24
            
            # Rate cell is parts[1]. Could be "23.6% (2719/11532)"
            rate_cell = parts[1]
            
            # Extract just the percentage: 23.6%
            rate_match = re.search(r"([\d.]+)%", rate_cell)
            if rate_match:
                rate_val = rate_match.group(1) + "%"
                if name not in rates_map:
                    rates_map[name] = {}
                rates_map[name][year] = rate_val

    except Exception as e:
        print(f"Warning: Could not fetch acceptance rates: {e}")
    
    return rates_map

def main():
    confs = fetch_conferences()
    
    # Check if we got data
    if not confs:
        print("No conferences found or error occurred. Skipping update.")
        return

    # Sort
    confs.sort(key=lambda x: x['deadline'])
    
    print(f"Total conferences parsed: {len(confs)}")
    
    # Write to JS
    with open(OUTPUT_FILE, 'w') as f:
        f.write("const conferences = ")
        json.dump(confs, f, indent=4)
        f.write(";")
    print(f"Updated {OUTPUT_FILE}")

if __name__ == "__main__":
    main()
