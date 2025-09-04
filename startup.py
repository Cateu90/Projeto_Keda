#!/usr/bin/env python3
"""
Script de inicialização para Railway
Cria tabelas e usuário admin automaticamente
"""
import os
import sys
import logging
from app.database import engine, Base, SessionLocal
from app.models import User
from passlib.context import CryptContext

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def create_tables():
    """Criar todas as tabelas no banco de dados"""
    try:
        Base.metadata.create_all(bind=engine)
        logger.info("✅ Tabelas criadas com sucesso!")
        return True
    except Exception as e:
        logger.error(f"❌ Erro ao criar tabelas: {e}")
        return False

def create_admin():
    """Criar usuário administrador"""
    db = SessionLocal()
    try:
        # Verificar se o usuário já existe
        existing_user = db.query(User).filter_by(username="kedamaster").first()
        if existing_user:
            logger.info("✅ Usuário 'kedamaster' já existe!")
            return True
        
        # Criar o usuário kedamaster
        kedamaster = User(
            username="kedamaster",
            hashed_password=pwd_context.hash("keda@123"),
            is_admin=True
        )
        db.add(kedamaster)
        db.commit()
        logger.info("✅ Usuário 'kedamaster' criado com sucesso!")
        logger.info("👤 Username: kedamaster")
        logger.info("🔑 Password: keda@123")
        logger.info("👑 Tipo: Administrador")
        return True
        
    except Exception as e:
        logger.error(f"❌ Erro ao criar usuário: {e}")
        db.rollback()
        return False
    finally:
        db.close()

def main():
    """Função principal de inicialização"""
    logger.info("🚀 Iniciando configuração do banco de dados...")
    
    # Verificar se DATABASE_URL está definida
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        logger.warning("⚠️ DATABASE_URL não encontrada, usando configuração local")
    else:
        logger.info(f"📊 Conectando ao banco: {database_url[:50]}...")
    
    # Criar tabelas
    if not create_tables():
        logger.error("❌ Falha ao criar tabelas")
        sys.exit(1)
    
    # Criar usuário admin
    if not create_admin():
        logger.error("❌ Falha ao criar usuário admin")
        sys.exit(1)
    
    logger.info("🎉 Inicialização concluída com sucesso!")

if __name__ == "__main__":
    main()
