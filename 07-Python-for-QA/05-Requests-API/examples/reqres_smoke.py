"""ReqRes smoke checks — run: pip install requests pytest && pytest reqres_smoke.py"""
import requests

BASE = "https://reqres.in/api"


def test_get_user():
    res = requests.get(f"{BASE}/users/2", timeout=10)
    assert res.status_code == 200
    assert res.json()["data"]["id"] == 2


def test_login():
    res = requests.post(
        f"{BASE}/login",
        json={"email": "eve.holt@reqres.in", "password": "cityslicka"},
        timeout=10,
    )
    assert res.status_code == 200
    assert "token" in res.json()
