from app.config import supabase
import secrets

def generate_api_key():
    return secrets.token_hex(16)

def create_device(name: str):
    api_key = generate_api_key()
    supabase.table("devices").insert({"api_key": api_key, "name": name}).execute()
    return {"api_key": api_key, "name": name}

def get_devices():
    result = supabase.table("devices").select("*").execute()
    return result.data