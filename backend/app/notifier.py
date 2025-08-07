import httpx
from .config import DISCORD_WEBHOOK_URL

async def send_discord_notification(content: str, webhook_url: str = None):
    url = webhook_url or DISCORD_WEBHOOK_URL
    if not url:
        return
    payload = {"content": content}
    async with httpx.AsyncClient(timeout=10) as client:
        try:
            await client.post(url, json=payload)
        except Exception as ex:
            pass  # Logging handled elsewhere