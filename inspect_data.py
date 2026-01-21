import requests
import yaml

GITHUB_API_URL = "https://api.github.com/repos/huggingface/ai-deadlines/contents/src/data/conferences"

def fetch_one():
    response = requests.get(GITHUB_API_URL)
    items = response.json()
    for item in items:
        if item['name'] == 'CVPR.yml': # Check a major one
            file_url = item['download_url']
            file_response = requests.get(file_url)
            conf_data = yaml.safe_load(file_response.text)
            print(conf_data[0])
            break

if __name__ == "__main__":
    fetch_one()
