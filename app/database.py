
import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker


database_url = os.getenv("DATABASE_URL")
if database_url:
	if database_url.startswith("mysql://"):
		database_url = database_url.replace("mysql://", "mysql+pymysql://", 1)
	SQLALCHEMY_DATABASE_URL = database_url
else:
	DB_USER = os.getenv("DB_USER")
	DB_PASS = os.getenv("DB_PASS")
	DB_HOST = os.getenv("DB_HOST")
	DB_NAME = os.getenv("DB_NAME")
	DB_PORT = os.getenv("DB_PORT", "3306")
	if not all([DB_USER, DB_PASS, DB_HOST, DB_NAME, DB_PORT]):
		raise Exception("Configure todas as variáveis de ambiente: DB_USER, DB_PASS, DB_HOST, DB_NAME, DB_PORT ou DATABASE_URL")
	SQLALCHEMY_DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
