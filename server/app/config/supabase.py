from app.config import Const
from supabase import create_client, Client

supabase: Client = create_client(Const.SUPABASE_URL, Const.SUPABASE_KEY)