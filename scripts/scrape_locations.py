
import json
import re
import sys
import time
import urllib.request
from html.parser import HTMLParser

# Simple HTML parser to find script tags with ld+json
class SchemaParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.schemas = []
        self.in_script = False
    
    def handle_starttag(self, tag, attrs):
        if tag == 'script':
            for k, v in attrs:
                if k == 'type' and v == 'application/ld+json':
                    self.in_script = True

    def handle_endtag(self, tag):
        if tag == 'script':
            self.in_script = False

    def handle_data(self, data):
        if self.in_script:
            self.schemas.append(data)

def scrape_locations(url_file):
    with open(url_file, 'r') as f:
        urls = [line.strip() for line in f if line.strip()]

    locations = []
    
    # Filter out likely non-location pages (state indexes, etc)
    # Heuristic: locations usually have specific names, not just state names
    # State pages often look like .../locations/texas/ or .../texas/
    # But some locations are at root /alamo-heights/
    # Let's try to scrape them all and filter by "LocalBusiness" type
    
    print(f"Scraping {len(urls)} URLs...")
    
    for i, url in enumerate(urls):
        try:
            # Skip known state pages if obvious
            if url.endswith('/locations/') or url.count('/') < 4:
                 pass # Check deeper? No, most are valid.
            
            print(f"[{i+1}/{len(urls)}] Fetching {url}...")
            
            req = urllib.request.Request(
                url, 
                headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
            )
            
            with urllib.request.urlopen(req, timeout=10) as response:
                html = response.read().decode('utf-8')
                
            parser = SchemaParser()
            parser.feed(html)
            
            best_match = None
            generic_name = "Heights Wellness Retreat"
            
            for schema_text in parser.schemas:
                try:
                    data = json.loads(schema_text)
                    if isinstance(data, list):
                        items = data
                    else:
                        items = [data]
                        
                    for item in items:
                        item_type = item.get('@type')
                        # Check for LocalBusiness or specific subtypes
                        if item_type in ['LocalBusiness', 'HealthAndBeautyBusiness', 'DaySpa', 'BeautySalon']:
                            name = item.get('name', '')
                            
                            # Candidate!
                            # If we haven't found anything yet, take it.
                            if not best_match:
                                best_match = item
                            
                            # If we have a match, but this one looks "better" (not generic), take it.
                            elif best_match.get('name') == generic_name and name != generic_name:
                                best_match = item
                                
                            # If current best has no address, and this one does, take it.
                            elif not best_match.get('address') and item.get('address'):
                                best_match = item

                except json.JSONDecodeError:
                    pass
            
            if best_match:
                loc = {
                    'name': best_match.get('name'),
                    'address': best_match.get('address'),
                    'telephone': best_match.get('telephone'),
                    'url': url,
                    'slug': url.strip('/').split('/')[-1]
                }
                
                # Only add if it looks like a real location (has distinct name or address)
                # Or if we stick with generic, well, at least we tried?
                # Actually, if it's generic, it might be a state page. Skip if name is generic and url is generic.
                
                if loc['name'] != generic_name or ('locations' not in url and 'massage' not in url):
                     locations.append(loc)
                     print(f"  FOUND: {loc['name']} ({loc['address'].get('addressLocality', '?') if isinstance(loc['address'], dict) else '?'})")
                     found = True
            
            if not found:
                print("  No specific LocalBusiness schema found.")
                
            time.sleep(0.5) # Be nice
            
        except Exception as e:
            print(f"  Error: {e}")

    # Deduplicate by name or slug
    unique_locations = {l['slug']: l for l in locations}.values()
    
    print(f"Total unique locations found: {len(unique_locations)}")
    
    with open('src/data/scraped_locations.json', 'w') as f:
        json.dump(list(unique_locations), f, indent=2)

if __name__ == "__main__":
    scrape_locations('location_candidates.txt')
