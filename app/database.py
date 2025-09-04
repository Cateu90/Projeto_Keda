from dotenv import load_dotenv
load_dotenv()

import os
import time
from sqlalchemy import create_engine, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from urllib.parse import quote_plus
import logging

database_url = os.getenv("DATABASE_URL")
if database_url:
	if database_url.startswith("mysql://"):
		database_url = database_url.replace("mysql://", "mysql+pymysql://", 1)
	SQLALCHEMY_DATABASE_URL = database_url
	print(f"Usando DATABASE_URL: {database_url[:50]}...")
else:
	DB_USER = os.getenv("DB_USER", "root")
	DB_PASS = os.getenv("DB_PASS", "Pururuca@1")
	DB_HOST = os.getenv("DB_HOST", "localhost")
	DB_NAME = os.getenv("DB_NAME", "kedadb")
	DB_PORT = os.getenv("DB_PORT", "3306")
	
	encoded_user = quote_plus(DB_USER)
	encoded_pass = quote_plus(DB_PASS)
	SQLALCHEMY_DATABASE_URL = f"mysql+pymysql://{encoded_user}:{encoded_pass}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
	print(f"Usando MySQL local: {DB_HOST}:{DB_PORT}/{DB_NAME}")

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

logger = logging.getLogger(__name__)

def wait_for_database(max_retries=30, delay=2):
    for attempt in range(max_retries):
        try:
            with engine.connect() as conn:
                conn.execute(text("SELECT 1"))
            logger.info("Conexão com banco de dados estabelecida!")
            return True
        except Exception as e:
            logger.warning(f"Tentativa {attempt + 1}/{max_retries} - Aguardando banco: {e}")
            if attempt < max_retries - 1:
                time.sleep(delay)
    logger.error("Não foi possível conectar ao banco de dados")
    return False

def create_tables_with_retry(max_retries=5, delay=2):
    for attempt in range(max_retries):
        try:
            Base.metadata.create_all(bind=engine)
            logger.info("Tabelas criadas com sucesso!")
            return True
        except Exception as e:
            logger.warning(f"Tentativa {attempt + 1}/{max_retries} de criação de tabelas: {e}")
            if attempt < max_retries - 1:
                time.sleep(delay)
            else:
                logger.error(f"Erro ao criar tabelas após {max_retries} tentativas: {e}")
                return False
    return False

def initialize_database():
    logger.info("Inicializando banco de dados...")
    
    if not wait_for_database():
        return False
    
    if not create_tables_with_retry():
        return False
    
    logger.info("Banco de dados inicializado com sucesso!")
    return True
