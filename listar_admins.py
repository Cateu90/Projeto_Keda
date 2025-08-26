from app.database import SessionLocal
from app.models import User

def listar_admins():
    db = SessionLocal()
    try:
        admins = db.query(User).filter(User.is_admin == True).all()
        for admin in admins:
            print(f"ID: {admin.id}, Usuário: {admin.username}, is_admin: {admin.is_admin}")
        if not admins:
            print("Nenhum administrador encontrado.")
    finally:
        db.close()

if __name__ == "__main__":
    listar_admins()
