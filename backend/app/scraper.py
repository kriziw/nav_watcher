import httpx
from bs4 import BeautifulSoup
from .utils import log_error

# Update these with the real URLs
AUCTION_URLS = {
    "Live": "https://arveresiarveres.hu/aktualis-arveresek",
    "Upcoming": "https://arveresiarveres.hu/kovetkezo-arveresek"
}

def parse_item(soup_item):
    def get_text(label):
        el = soup_item.find(lambda tag: tag.name == "div" and label in tag.text)
        return el.text.replace(label, "").strip() if el else None

    title = get_text("Tétel megnevezése:")
    value = get_text("Becsérték:")
    min_bid = get_text("Minimál ajánlat:")
    description = get_text("Egyéb infó:")
    link = soup_item.find("a", href=True)
    link = link['href'] if link else None

    return {
        "title": title,
        "value": value,
        "min_bid": min_bid,
        "description": description,
        "link": link,
    }

async def fetch_auction_items(section: str):
    url = AUCTION_URLS[section]
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            r = await client.get(url)
            r.raise_for_status()
            soup = BeautifulSoup(r.text, "html.parser")
            # You will need to adjust selectors based on the real HTML
            items = soup.find_all("div", class_="auction-item")
            parsed = [parse_item(item) for item in items]
            for item in parsed:
                item["section"] = section
            return parsed
    except Exception as ex:
        log_error(f"Scraping {section} failed: {str(ex)}", url)
        return []