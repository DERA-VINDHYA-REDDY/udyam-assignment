from sqlalchemy import Table, Column, Integer, String, MetaData, DateTime
from sqlalchemy.sql import func

metadata = MetaData()

udyam_registrations = Table(
    'udyam_registrations', metadata,
    Column('id', Integer, primary_key=True),
    Column('aadhaar_number', String(12), nullable=False),
    Column('name_as_per_aadhaar', String, nullable=False),
    Column('pan_number', String(10), nullable=False),
    Column('created_at', DateTime, server_default=func.now())
)
