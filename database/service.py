from .db import pool


def load_config() -> list[tuple[str, str]]:
    with pool.connection() as conn:
        return conn.execute(
            "SELECT key, value FROM config"
        ).fetchall()


def load_wake_ups() -> list[tuple[int, int, int, str]]:
    with pool.connection() as conn:
        return conn.execute(
            "SELECT hour, minute, second, type FROM config_wake_ups"
        ).fetchall()


def insert_trade(ticker: str, quantity: int, price: float, action: str, performed: bool):
    with pool.connection() as conn:
        return conn.execute(
            "INSERT INTO trades (ticker, quantity, price, action, performed)" + 
            "VALUES (%s, %s, %s, %s, %s)",
            (ticker, quantity, price, action, performed)
        )
