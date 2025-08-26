from sqlalchemy.orm import Session
from ..models import Manual
from ..schemas.manual import ManualCreate

class ManualRepository:
    def get_all(self, db: Session):
        return db.query(Manual).all()

    def get(self, db: Session, manual_id: int):
        return db.query(Manual).filter(Manual.id == manual_id).first()

    def create(self, db: Session, manual: ManualCreate):
        db_manual = Manual(**manual.dict())
        db.add(db_manual)
        db.commit()
        db.refresh(db_manual)
        return db_manual

    def delete(self, db: Session, manual_id: int):
        db_manual = db.query(Manual).filter(Manual.id == manual_id).first()
        if db_manual:
            db.delete(db_manual)
            db.commit()
        return db_manual
