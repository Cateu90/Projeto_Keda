from database import SessionLocal
from models import User
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def create_users():
    db = SessionLocal()
    if not db.query(User).filter_by(username="admin").first():
        admin = User(
            username="admin",
            hashed_password=pwd_context.hash("admin123"),
            is_admin=True
        )
        db.add(admin)
    if not db.query(User).filter_by(username="cliente").first():
        cliente = User(
            username="cliente",
            hashed_password=pwd_context.hash("cliente123"),
            is_admin=False
        )
        db.add(cliente)
    db.commit()
    db.close()

if __name__ == "__main__":
    create_users()
