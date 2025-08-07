from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db import init_db, SessionLocal, AuctionItem, Setting
from . import api, scraper, notifier, config, utils
from sqlalchemy.orm import Session
import asyncio

app = FastAPI()
app.include_router(api.router)
init_db()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict in prod!
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

async def monitor_auctions():
    await asyncio.sleep(5)
    while True:
        try:
            db: Session = SessionLocal()
            # Get settings
            keywords = db.query(Setting).filter_by(key="keywords").first()
            keywords = [k.strip() for k in (keywords.value if keywords else "").split(",") if k.strip()]
            webhook_url = db.query(Setting).filter_by(key="webhook_url").first()
            webhook_url = webhook_url.value if webhook_url else config.DISCORD_WEBHOOK_URL
            prune_enabled = db.query(Setting).filter_by(key="prune_enabled").first()
            prune_enabled = prune_enabled.value == "true" if prune_enabled else False
            prune_limit = db.query(Setting).filter_by(key="prune_limit").first()
            prune_limit = int(prune_limit.value) if prune_limit else 1000

            new_items = []
            for section in ["Live", "Upcoming"]:
                items = await scraper.fetch_auction_items(section)
                for item in items:
                    if not item.get("title") or not item.get("link"):
                        continue
                    # Check keyword match
                    matched = [kw for kw in keywords if kw.lower() in (item["title"] or "").lower()]
                    if not matched:
                        continue
                    # Check if already seen
                    exists = db.query(AuctionItem).filter_by(link=item["link"]).first()
                    if not exists:
                        ai = AuctionItem(
                            title=item["title"],
                            value=item["value"],
                            min_bid=item["min_bid"],
                            description=item["description"],
                            link=item["link"],
                            keywords=", ".join(matched),
                            section=section
                        )
                        db.add(ai)
                        db.commit()
                        new_items.append(ai)
                        # Notify
                        msg = (
                            f"**{ai.title}**\n"
                            f"Becsérték: {ai.value or '-'}\n"
                            f"Minimál ajánlat: {ai.min_bid or '-'}\n"
                            f"Egyéb infó: {ai.description or '-'}\n"
                            f"Szekció: {ai.section}\n"
                            f"Találat dátuma: {ai.found_at}\n"
                            f"Link: {ai.link}\n"
                            f"Találat kulcsszavak: {ai.keywords}"
                        )
                        await notifier.send_discord_notification(msg, webhook_url)
            # Prune history if needed
            if prune_enabled:
                count = db.query(AuctionItem).count()
                if count > prune_limit:
                    ids = [x.id for x in db.query(AuctionItem).order_by(AuctionItem.found_at.desc()).offset(prune_limit).all()]
                    db.query(AuctionItem).filter(AuctionItem.id.in_(ids)).delete(synchronize_session=False)
                    db.commit()
            db.close()
        except Exception as ex:
            utils.log_error(str(ex), "monitor_auctions")
            await notifier.send_discord_notification(f":warning: Monitor error: {str(ex)}")
        await asyncio.sleep(config.POLL_INTERVAL_MINUTES * 60)

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(monitor_auctions())