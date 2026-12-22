"""Cria um usuário do site."""

import getpass

import psycopg
from werkzeug.security import generate_password_hash

from banco import carregar_env, conectar_banco


def main():
    carregar_env()
    nome = input("Nome: ").strip()
    email = input("E-mail: ").strip().lower()
    senha = getpass.getpass("Senha (mínimo 8 caracteres): ")

    if not nome or "@" not in email:
        return print("Nome ou e-mail inválido.")
    if len(senha) < 8:
        return print("A senha precisa ter pelo menos 8 caracteres.")
    if senha != getpass.getpass("Confirmar senha: "):
        return print("As senhas não são iguais.")

    tipo = (
        "admin" if input("É administrador? (s/N): ").strip().lower() == "s" else "aluno"
    )

    try:
        with conectar_banco() as conexao, conexao.cursor() as cursor:
            cursor.execute(
                "INSERT INTO usuarios (nome, email, senha, tipo) VALUES (%s, %s, %s, %s)",
                (nome, email, generate_password_hash(senha), tipo),
            )
        print(f"Usuário criado como {tipo}.")
    except psycopg.errors.UniqueViolation:
        print("Esse e-mail já está cadastrado.")
    except psycopg.Error as erro:
        print("Erro no PostgreSQL:", erro)


if __name__ == "__main__":
    main()
