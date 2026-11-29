FROM python:3.13.5-slim

WORKDIR /acorn

COPY py-requirements.txt .

RUN pip install --no-cache-dir -r py-requirements.txt

COPY . .

CMD ["python", "-m", "acorn"]