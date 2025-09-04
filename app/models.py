
from sqlalchemy import Boolean, Column, Integer, String
from .database import Base

class Manual(Base):
    __tablename__ = "manuais"
    id = Column(Integer, primary_key=True, index=True)
    titulo = Column(String(255))
    maquina = Column(String(255))
    arquivo = Column(String(255))  # caminho do arquivo

class Receita(Base):
    __tablename__ = "receitas"
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String(255))
    material = Column(String(255))
    maquina = Column(String(255))
    grau_dureza = Column(String(255))
    from sqlalchemy import Text
    dados = Column(Text)  # JSON string com os dados da tabela

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(255), unique=True, index=True)
    hashed_password = Column(String(255))
    is_admin = Column(Boolean, default=False)



class Cliente(Base):
    __tablename__ = "clientes"
    id = Column(Integer, primary_key=True, index=True)
    num_serie = Column(String(255), unique=True, index=True)
    empresa = Column(String(255))
    senha = Column(String(255))

# Modelo para vídeos
class Video(Base):
    __tablename__ = "videos"
    id = Column(Integer, primary_key=True, index=True)
    titulo = Column(String(255), nullable=False)
    url = Column(String(255), nullable=False)  # Link do vídeo (YouTube, Vimeo, etc)
    descricao = Column(String(255), nullable=True)
    maquina = Column(String(255), nullable=True)  # Máquina relacionada (opcional)
