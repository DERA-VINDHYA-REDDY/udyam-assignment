import pytest
from pydantic import ValidationError
from backend.app.schemas import Registration

def test_valid_registration():
    reg = Registration(aadhaar_number='123412341234', name_as_per_aadhaar='Test User', pan_number='ABCDE1234F')
    assert reg.aadhaar_number == '123412341234'

def test_invalid_pan():
    with pytest.raises(ValidationError):
        Registration(aadhaar_number='123412341234', name_as_per_aadhaar='X', pan_number='BADPAN')
