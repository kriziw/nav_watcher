from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from .db import SessionLocal, AuctionItem, ErrorLog, Setting
from .schemas import AuctionItem as AuctionItemSchema, ErrorLog as ErrorLogSchema, Setting as SettingSchema
from typing import List, Optional
from datetime import datetime

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/history", response_model=List[AuctionItemSchema])
def get_history(
    keyword: Optional[str] = None,
    section: Optional[str] = None,
    date_from: Optional[datetime] = None,
    date_to: Optional[datetime] = None,
    db: Session = Depends(get_db)
):
    q = db.query(AuctionItem)
    if keyword:
        q = q.filter(AuctionItem.title.ilike(f"%{keyword}%"))
    if section:
        q = q.filter(AuctionItem.section == section)
    if date_from:
        q = q.filter(AuctionItem.found_at >= date_from)
    if date_to:
        q = q.filter(AuctionItem.found_at <= date_to)
    return q.order_by(AuctionItem.found_at.desc()).all()

@router.get("/errors", response_model=List[ErrorLogSchema])
def get_errors(db: Session = Depends(get_db)):
    return db.query(ErrorLog).order_by(ErrorLog.created_at.desc()).all()

@router.delete("/errors")
def clear_errors(db: Session = Depends(get_db)):
    db.query(ErrorLog).delete()
    db.commit()
    return {"ok": True}

@router.get("/settings", response_model=List[SettingSchema])
def get_settings(db: Session = Depends(get_db)):
    return db.query(Setting).all()

@router.post("/settings")
def set_setting(setting: SettingSchema, db: Session = Depends(get_db)):
    obj = db.query(Setting).filter_by(key=setting.key).first()
    if obj:
        obj.value = setting.value
    else:
        obj = Setting(key=setting.key, value=setting.value)
        db.add(obj)
    db.commit()
    return {"ok": True}