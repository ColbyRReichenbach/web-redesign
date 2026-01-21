
import json
import random
import uuid

# Configuration
CORE_SERVICES = ['massage-swedish', 'massage-deep-tissue', 'massage-prenatal', 'massage-couples', 'facial-essential', 'facial-anti-aging', 'facial-clear-skin']
SPECIALTY_SERVICES = ['massage-sports', 'facial-hydrafacial']
TECH_SERVICES = ['tech-cryotherapy', 'tech-infrared-sauna', 'tech-red-light', 'tech-halotherapy', 'tech-lymphatic']

IMAGES_POOL = [
    {
        "hero": "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=2000",
        "interior": ["https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800"]
    },
    {
        "hero": "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000",
        "interior": ["https://images.unsplash.com/photo-1591343395902-1ad8b0a996b9?auto=format&fit=crop&q=80&w=800"]
    },
    {
        "hero": "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=2000",
        "interior": ["https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800"]
    },
    {
        "hero": "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000",
        "interior": ["https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800"]
    },
    {
        "hero": "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=2000",
        "interior": ["https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800"]
    }
]

def process_locations():
    try:
        with open('src/data/scraped_locations.json', 'r') as f:
            raw_locations = json.load(f)
    except FileNotFoundError:
        print("Scraped file not found!")
        return

    # Deduplicate by Name
    unique_map = {}
    for loc in raw_locations:
        name = loc['name']
        slug = loc['slug']
        # If name exists, keep the one with longer address (likely more complete)
        # Or just keep the first generic non-generic one
        if name not in unique_map:
            unique_map[name] = loc
        else:
            # Update if existing has no street address and new one does
            existing = unique_map[name]
            if not existing.get('address', {}).get('streetAddress') and loc.get('address', {}).get('streetAddress'):
                unique_map[name] = loc
    
    locations = list(unique_map.values())
    print(f"Processing {len(locations)} unique locations...")

    ts_output = """import { RetreatLocation } from './mockLocations';

export const mockLocations: RetreatLocation[] = [
"""

    for i, loc in enumerate(locations):
        
        # Determine Type & Services
        is_wellness_retreat = "wellness retreat" in loc['name'].lower()
        
        services = []
        services.extend(CORE_SERVICES) # Always have core

        if is_wellness_retreat:
            # 100% Availability for Wellness Retreats
            services.extend(SPECIALTY_SERVICES)
            services.extend(TECH_SERVICES)
            formatted_name = loc['name'] # Keep full name
            location_type = 'wellness-retreat'
        else:
            # Standard Massage Heights -> Limited Tech
            # Randomize Specialty (high prob)
            for s in SPECIALTY_SERVICES:
                if random.random() < 0.9:
                    services.append(s)
            
            # Very limited Tech (low prob, maybe just 1 item)
            # UPDATE: Removed to strictly enforce "Standard = No Tech" for demo clarity
            # for s in TECH_SERVICES:
            #    if random.random() < 0.1: 
            #        services.append(s)
            
            formatted_name = loc['name']
            location_type = 'standard'
        
        # Determine Address
        addr = loc.get('address')
        if not isinstance(addr, dict):
            addr = {}
            
        street = addr.get('streetAddress', '123 Wellness Blvd')
        city = addr.get('addressLocality', 'Cityville')
        state = addr.get('addressRegion', 'ST')
        zip_code = addr.get('postalCode', '00000')
        
        # Determine ID
        lid = f"loc_{i+1}_{loc['slug']}"
        
        # Images
        imgs = random.choice(IMAGES_POOL)
        
        # Mock Coords (could use geocoding but random jitter around US center is fine for lists, 
        # but for filtering we need at least valid states. Filtering is by string match mostly.)
        coords = { "lat": 0, "lng": 0 } 

        # Format as TS Object
        ts_output += "    {\n"
        ts_output += f"        id: \"{lid}\",\n"
        ts_output += f"        slug: \"{loc['slug']}\",\n"
        ts_output += f"        name: \"{loc['name']}\",\n"
        ts_output += "        address: {\n"
        ts_output += f"            street: \"{street}\",\n"
        ts_output += f"            city: \"{city}\",\n"
        ts_output += f"            state: \"{state}\",\n"
        ts_output += f"            zip: \"{zip_code}\"\n"
        ts_output += "        },\n"
        ts_output += f"        phone: \"{loc.get('telephone', '(555) 555-5555')}\",\n"
        ts_output += f"        coordinates: {{ lat: {coords['lat']}, lng: {coords['lng']} }},\n"
        ts_output += "        features: [\"Couples Suites\", \"Elevated Facials\"],\n"
        ts_output += "        images: {\n"
        ts_output += f"            hero: \"{imgs['hero']}\",\n"
        ts_output += "            interior: [\n"
        for img in imgs['interior']:
             ts_output += f"                \"{img}\",\n"
        ts_output += "            ]\n"
        ts_output += "        },\n"
        ts_output += f"        zenoti_center_id: \"{str(uuid.uuid4())}\",\n"
        ts_output += f"        locationType: '{location_type}',\n"
        ts_output += "        availableServiceIds: [\n"
        for sid in services:
            ts_output += f"            '{sid}',\n"
        ts_output += "        ]\n"
        ts_output += "    },\n"

    ts_output += "];\n"
    
    # Also export the interface again (or better, keep the interface in a specific file and import it? 
    # Current mockLocations.ts has interface + data. I should preserve the interface.)
    
    interface_def = """export interface RetreatLocation {
    id: string;
    slug: string;
    name: string;
    address: {
        street: string;
        city: string;
        state: string;
        zip: string;
    };
    phone: string;
    coordinates: {
        lat: number;
        lng: number;
    };
    features: string[];
    images: {
        hero: string;
        interior: string[];
    };
    zenoti_center_id: string;
    locationType: 'wellness-retreat' | 'standard';
    availableServiceIds: string[]; // Explicit list of service IDs available at this location
}

"""
    
    with open('src/data/mockLocations.ts', 'w') as f:
        f.write(interface_def + ts_output)
    
    print(f"Generated src/data/mockLocations.ts with {len(locations)} locations.")

if __name__ == "__main__":
    process_locations()
