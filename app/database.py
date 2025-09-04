from dotenv import load_dotenv
load_dotenv()

import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from urllib.parse import quote_plus


# Railway fornece DATABASE_URL automaticamente
database_url = os.getenv("DATABASE_URL")
if database_url:
	# Railway usa mysql://, converter para mysql+pymysql://
	if database_url.startswith("mysql://"):
		database_url = database_url.replace("mysql://", "mysql+pymysql://", 1)
	SQLALCHEMY_DATABASE_URL = database_url
	print(f"Usando DATABASE_URL: {database_url[:50]}...")  # Log para debug
else:
	# Fallback para desenvolvimento local
	DB_USER = os.getenv("DB_USER", "root")
	DB_PASS = os.getenv("DB_PASS", "Pururuca@1")
	DB_HOST = os.getenv("DB_HOST", "localhost")
	DB_NAME = os.getenv("DB_NAME", "kedadb")
	DB_PORT = os.getenv("DB_PORT", "3306")
	
	encoded_user = quote_plus(DB_USER)
	encoded_pass = quote_plus(DB_PASS)
	SQLALCHEMY_DATABASE_URL = f"mysql+pymysql://{encoded_user}:{encoded_pass}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
	print(f"Usando fallback local: {DB_HOST}:{DB_PORT}/{DB_NAME}")  # Log para debug

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Criar tabelas automaticamente quando a aplicação iniciar
def create_tables():
    """Criar todas as tabelas no banco de dados"""
    try:
        Base.metadata.create_all(bind=engine)
        print("✅ Tabelas criadas com sucesso!")
        return True
    except Exception as e:
        print(f"❌ Erro ao criar tabelas: {e}")
        return False

# Executar criação de tabelas na importação
create_tables()
