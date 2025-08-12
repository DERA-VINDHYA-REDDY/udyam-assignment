from fastapi import FastAPI, HTTPException
from .schemas import Registration
from .crud import init_db, engine, save_registration

app = FastAPI(title='Udyam Mock API')

@app.on_event('startup')
def startup():
    init_db()

@app.post('/submit')
def submit(data: Registration):
    try:
        with engine.begin() as conn:
            save_registration(conn, data.dict())
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    return {"detail":"saved"}
