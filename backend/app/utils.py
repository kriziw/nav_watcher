import logging
from .db import SessionLocal, ErrorLog

def log_error(message: str, context: str = None):
    db = SessionLocal()
    err = ErrorLog(message=message[:2000], context=context)
    db.add(err)
    db.commit()
    db.close()
    logging.error(f"{message} - {context or ''}")