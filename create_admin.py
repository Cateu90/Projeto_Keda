from app.database import SessionLocal
from app.models import User
from passlib.context import CryptContext
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def create_admin():
    """Criar usuário administrador"""
    db = SessionLocal()
    try:
        # Verificar se o usuário já existe
        existing_user = db.query(User).filter_by(username="kedamaster").first()
        if existing_user:
            logger.info("Usuário 'kedamaster' já existe!")
            return
        
        # Criar o usuário kedamaster
        kedamaster = User(
            username="kedamaster",
            hashed_password=pwd_context.hash("keda@123"),
            is_admin=True
        )
        db.add(kedamaster)
        db.commit()
        logger.info("Usuário 'kedamaster' criado com sucesso!")
        logger.info("Username: kedamaster")
        logger.info("Password: keda@123")
        logger.info("Tipo: Administrador")
        
    except Exception as e:
        logger.error(f"Erro ao criar usuário: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    create_admin()
