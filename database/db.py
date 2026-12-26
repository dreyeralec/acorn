import os

from psycopg_pool import ConnectionPool
from dotenv import load_dotenv

_ = load_dotenv()

db_str = os.getenv("DATABASE_URL")
if (db_str == None):
    raise LookupError("Couldn't find database url in env")


pool = ConnectionPool(conninfo=db_str, open=True)