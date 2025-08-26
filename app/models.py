
from sqlalchemy import Boolean, Column, Integer, String
from .database import Base

class Manual(Base):
    __tablename__ = "manuais"
    id = Column(Integer, primary_key=True, index=True)
    titulo = Column(String)
    maquina = Column(String)
    arquivo = Column(String)  # caminho do arquivo

class Receita(Base):
    __tablename__ = "receitas"
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String)
    material = Column(String)
    maquina = Column(String)
    grau_dureza = Column(String)
    dados = Column(String)  # JSON string com os dados da tabela

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_admin = Column(Boolean, default=False)


class Cliente(Base):
    __tablename__ = "clientes"
    id = Column(Integer, primary_key=True, index=True)
    num_serie = Column(String, unique=True, index=True)
    empresa = Column(String)
    senha = Column(String)
