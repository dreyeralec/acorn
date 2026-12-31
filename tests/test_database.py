# test database
import pytest

from database.service import insert_trade


def test_insert_trade():
    _ = insert_trade("test", 1, -1, "BUY", True) 
