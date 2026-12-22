"""Configuração compartilhada: arquivo .env e conexão com o PostgreSQL."""

import os
from pathlib import Path

import psycopg


def carregar_env():
    arquivo = Path(__file__).with_name(".env")
    if arquivo.exists():
        for linha in arquivo.read_text(encoding="utf-8-sig").splitlines():
            if "=" in linha and not linha.lstrip().startswith("#"):
                chave, valor = linha.split("=", 1)
                os.environ.setdefault(chave.strip(), valor.strip())


def conectar_banco():
    return psycopg.connect(
        dbname=os.getenv("DB_NAME", "judo_balbino"),
        user=os.getenv("DB_USER", "postgres"),
        password=os.getenv("DB_PASSWORD"),
        host=os.getenv("DB_HOST", "localhost"),
        port=os.getenv("DB_PORT", "5432"),
        connect_timeout=5,
    )
