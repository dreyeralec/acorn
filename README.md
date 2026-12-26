Acorn is a fully autonomous securities trading system using the IB Gateway from Interactive Brokers and ChatGPT as its brain.
Acorn uses Telegram to interface with the user, allowing the user to control the system from anywhere.

## Configuration - (Use Web Interface)
```
  environment: ("container", "local") configure where acorn is being launched. This changes the host address for connecting to IB Gateway
  account_type: ("paper", "live") decides what account type to use
  data_relevancy: 1 for live data (requires subscription), 2 for frozen (market closed, free), 3 for 15-20 minute delay (free)
  limit_MoE: (0 - 1) margin of error for AI generated limit prices vs actual market price
  model: OpenAI model to be used
  timeout: time the user has to respond to a trade proposition on telegram
  wake_ups:
    - hour: hour of the wakeup
      minute: minute of the wakeup
      second: second of the wakeup
      type: "trade", "analysis"; event ran during wake up
```

## Event types
Events ran during wake up

**Trade** (prompts/TRADE.txt)

Model looks at portfolio and account data and sends user any actions it wants to take via telegram.

**Analysis** (prompts/ANALYSIS.txt)

Model reviews portfolio performance, gives user an overview of how the portfolio is doing vs. broader market.

## Containers - (docker-compose.yaml)
- IB Gateway - gateway service allowing Acorn to place orders with Interactive Brokers
- Acorn - facilitates API calls with OpenAI's API and the IB Gateway

## Environment File - (.env)
Currently, Acorn uses a .env file to inject credentials.
```
    OPENAI_API_KEY: string API key available at https://openai.com/api/
    TELEGRAM_BOT_KEY: string key to provide programmatic access to your telegram bot. Available at https://core.telegram.org/bots/tutorial
    TWS_USERID: your interactive brokers username
    TWS_PASSWORD: your interactive brokers password, needed in order to launch the ib-gateway image
```

## Web Interface
Acorn uses a web interface to modify configuration settings and view trade history.

## How to Start
Run ./acorn-start.sh in the /acorn directory to launch containers.
Run ./acorn-start.sh -dev to run the local development version (requires starting IB Gateway manually).