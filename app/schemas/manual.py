from pydantic import BaseModel

class ManualBase(BaseModel):
    titulo: str
    maquina: str
    arquivo: str

class ManualCreate(ManualBase):
    pass

class Manual(ManualBase):
    id: int
    class Config:
        from_attributes = True
