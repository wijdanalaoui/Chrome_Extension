import requests

url = "http://localhost:8080/DFINAL/restapi/translate"

data = {
    "text": "I really like this cat in front of me"
}

try:
    response = requests.post(url, data=data)
    print("Status code:", response.status_code)
    print("Response:", response.text)
except requests.exceptions.RequestException as e:
    print("Error:", e)