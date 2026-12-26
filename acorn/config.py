import os

from dotenv import load_dotenv
from database.service import load_config, load_wake_ups

_ = load_dotenv()


class WakeUpEvent():
    type: str
    hour: int
    minute: int
    second: int

    def __init__(self, type: str, hour: int, minute: int, second: int) -> None:
        _type: str = type.lower()
        if _type not in ["trade", "analysis"]:
            raise ValueError("Type must be of 'trade' or 'analysis'")
        elif hour > 23 or hour < 0:
            raise ValueError("Hour must be between 0 and 23")
        elif minute > 59 or minute < 0:
            raise ValueError("Minute must be between 0 and 59")
        elif second > 59 or second < 0:
            raise ValueError("Second must be between 0 and 59")

        self.type = _type
        self.hour = hour
        self.minute = minute
        self.second = second


class Config:
    def __init__(self) -> None:
        self.load_config()


    def load_config(self) -> None:
        _config_data = dict(load_config())
        _wake_up_data = load_wake_ups()
        self.ibg_port: int = _get_port(acc_type=_config_data["account_type"], environment=_config_data["env"])
        self.host: str = _get_host(environment=_config_data["env"])
        self.data_relevancy: int = int(_config_data["data_relevancy"])
        self.limit_MoE: float = float(_config_data["limit_MoE"])
        self.model: str = _config_data["model"]
        self.timeout: int = int(_config_data["timeout"])
        self.openai_key: str | None = os.getenv("OPENAI_API_KEY")
        self.telegram_bot_key: str | None = os.getenv("TELEGRAM_BOT_KEY")
        self.wake_up_events: list[WakeUpEvent] = _build_wake_up_events(wake_ups=_wake_up_data)


def _get_port(acc_type: str, environment: str) -> int:
    if environment == "local" and acc_type == "live":
        return 4001
    elif environment == "local" and acc_type == "paper":
        return 4002
    elif environment == "container" and acc_type == "live":
        return 4003
    elif environment == "container" and acc_type == "paper":
        return 4004
    else:
        raise NotImplementedError(f"No port assigned for: {acc_type} and environment: {environment}")


def _get_host(environment: str) -> str:
    if environment == "local":
        return "127.0.0.1"
    elif environment == "container":
        return "ib-gateway"
    else:
        raise NotImplementedError(f"No environment configuration for {environment}")


def _build_wake_up_events(wake_ups: list[tuple[int, int, int, str]]) -> list[WakeUpEvent]:
    _wake_ups: list[WakeUpEvent] = []
    for event in wake_ups:
        _wake_ups.append(WakeUpEvent(
            hour=event[0],
            minute=event[1],
            second=event[2],
            type=event[3]
        ))
    return _wake_ups


config: Config = Config()