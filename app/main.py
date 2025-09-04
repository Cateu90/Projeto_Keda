from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from .routers import pages
from .routers import manuais
from .routers import receitas
from .routers import videos
from . import models
from .database import engine

models.Base.metadata.create_all(bind=engine)


from fastapi.templating import Jinja2Templates
app = FastAPI()
app.state.templates = Jinja2Templates(directory="app/templates")

app.mount("/static", StaticFiles(directory="app/static"), name="static")
app.include_router(pages.router)
app.include_router(manuais.router)
app.include_router(receitas.router)
app.include_router(videos.router)
