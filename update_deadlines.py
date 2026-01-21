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
                            "link": item.get('link', '')
                        }
                        conferences.append(conf_obj)

    except requests.exceptions.RequestException as e:
        print(f"Error fetching data: {e}")
    except yaml.YAMLError as e:
        print(f"Error parsing YAML: {e}")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
    return conferences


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
