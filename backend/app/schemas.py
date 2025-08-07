from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class AuctionItemBase(BaseModel):
    title: str
    value: Optional[str] = None
    min_bid: Optional[str] = None
    description: Optional[str] = None
    link: str
    keywords: Optional[str] = None
    section: Optional[str] = None

class AuctionItemCreate(AuctionItemBase):
    pass

class AuctionItem(AuctionItemBase):
    id: int
    found_at: datetime

    class Config:
        orm_mode = True

class ErrorLog(BaseModel):
    id: int
    message: str
    context: Optional[str] = None
    created_at: datetime

    class Config:
        orm_mode = True

class Setting(BaseModel):
    key: str
    value: str