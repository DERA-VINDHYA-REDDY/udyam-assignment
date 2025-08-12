from sqlalchemy import create_engine
from sqlalchemy.sql import insert
from .models import udyam_registrations, metadata
import os

DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://postgres:postgres@db:5432/postgres')
engine = create_engine(DATABASE_URL)

def init_db():
    metadata.create_all(engine)

def save_registration(conn, data:dict):
    stmt = insert(udyam_registrations).values(**data)
    conn.execute(stmt)
