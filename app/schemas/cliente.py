from pydantic import BaseModel

class ClienteBase(BaseModel):
    num_serie: str
    empresa: str

class ClienteCreate(ClienteBase):
    senha: str

class Cliente(ClienteBase):
    id: int

    class Config:
        from_attributes = True
