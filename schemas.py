from pydantic import BaseModel, constr

class Registration(BaseModel):
    aadhaar_number: constr(regex=r'^[0-9]{12}$')
    name_as_per_aadhaar: str
    pan_number: constr(regex=r'^[A-Z]{5}[0-9]{4}[A-Z]{1}$')
