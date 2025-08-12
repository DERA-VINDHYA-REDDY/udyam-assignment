from bs4 import BeautifulSoup
import requests
import json

UDYAM_URL = "https://udyamregistration.gov.in/UdyamRegistration.aspx"

def extract_static_fields(html):
    soup = BeautifulSoup(html, "html.parser")
    schema = {"step1": {"fields": []}, "step2": {"fields": []}}
    inputs = soup.find_all("input")
    for inp in inputs:
        name = inp.get('name') or inp.get('id') or ''
        label_text = ''
        if inp.has_attr('id'):
            lab = soup.find('label', {'for': inp['id']})
            if lab:
                label_text = lab.get_text(strip=True)
        field = {"name": name, "label": label_text, "type": inp.get('type','text')}
        if 'aadhaar' in name.lower() or 'aadhar' in name.lower():
            field['pattern'] = r'^[0-9]{12}$'
            schema['step1']['fields'].append(field)
        elif 'otp' in name.lower():
            field['pattern'] = r'^[0-9]{6}$'
            schema['step1']['fields'].append(field)
        elif 'pan' in name.lower():
            field['pattern'] = r'^[A-Z]{5}[0-9]{4}[A-Z]{1}$'
            schema['step2']['fields'].append(field)
    return schema

if __name__ == '__main__':
    resp = requests.get(UDYAM_URL, timeout=15)
    schema = extract_static_fields(resp.text)
    with open('schema_output.json','w') as f:
        json.dump(schema,f,indent=2)
    print('Wrote schema_output.json')
