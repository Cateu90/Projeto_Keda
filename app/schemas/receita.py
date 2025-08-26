from pydantic import BaseModel
from typing import Any

class ReceitaBase(BaseModel):
    nome: str
    material: str
    maquina: str
    grau_dureza: str
    dados: Any  # pode ser dict ou list

class ReceitaCreate(ReceitaBase):
    pass

class Receita(ReceitaBase):
    id: int
    class Config:
        from_attributes = True
