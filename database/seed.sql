-- create db
CREATE DATABASE acorn;

-- connect to db
\connect acorn

-- create trades table
CREATE TABLE trades (
    id SERIAL PRIMARY KEY,
    ticker VARCHAR(10) NOT NULL,
    quantity INTEGER NOT NULL,
    price NUMERIC(12, 2) NOT NULL,
    action VARCHAR(10) NOT NULL,
    performed BOOLEAN DEFAULT false,
    created TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- create config table
CREATE TABLE config (
    id SERIAL PRIMARY KEY,
    key VARCHAR(50) NOT NULL UNIQUE,
    value TEXT NOT NULL,
    description TEXT
);

-- insert into config table
INSERT INTO config (key, value, description)
VALUES
('env', 'local', 'container or local'),
('account_type', 'paper', 'paper or live'),
('data_relevancy', '3', '1: live, 2: frozen, 3: delayed'),
('limit_MoE', '0.04', 'margin of error allowed for limit orders vs. market price'),
('model', 'gpt-5.4-mini', 'LLM for acorn to use'),
('timeout', '3000', 'miliseconds Acorn will wait for a telegram response');

-- create wake ups table
CREATE TABLE config_wake_ups (
    id SERIAL PRIMARY KEY,
    hour INTEGER NOT NULL,
    minute INTEGER NOT NULL,
    second INTEGER NOT NULL,
    type VARCHAR(10) NOT NULL CHECK(type IN ('trade', 'analysis')),
    UNIQUE (hour, minute, second, type)
);

-- insert into wake ups table
INSERT INTO config_wake_ups (hour, minute, second, type)
VALUES
(9, 30, 1, 'trade'),
(12, 45, 0, 'trade'),
(16, 0, 0, 'analysis');
