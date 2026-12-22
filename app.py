import os
import time
from datetime import timedelta

import psycopg
from banco import carregar_env, conectar_banco
from flask import Flask, jsonify, redirect, request, send_from_directory, session
from werkzeug.security import check_password_hash, generate_password_hash

carregar_env()

PUBLIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "publico")

# Somente a pasta "publico" é acessível pelo navegador.
app = Flask(__name__, static_folder=PUBLIC_DIR, static_url_path="")

chave = os.getenv("SECRET_KEY", "")
if len(chave) < 32:
    raise RuntimeError("Defina SECRET_KEY no arquivo .env (veja o LEIA-ME).")

app.config.update(
    SECRET_KEY=chave,
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    # Use COOKIE_SEGURO=1 quando o site estiver em HTTPS.
    SESSION_COOKIE_SECURE=os.getenv("COOKIE_SEGURO") == "1",
    PERMANENT_SESSION_LIFETIME=timedelta(hours=8),
    MAX_CONTENT_LENGTH=16 * 1024,
)

# Dados de exemplo (fictícios). Não coloque alunos reais sem autorização.
ALUNOS = [
    {
        "id": 1,
        "nome": "João Silva",
        "faixa": "azul",
        "faixaNome": "Azul",
        "entrada": "2022",
        "status": "ativo",
        "historico": [],
    },
    {
        "id": 2,
        "nome": "Maria Santos",
        "faixa": "amarela",
        "faixaNome": "Amarela",
        "entrada": "2023",
        "status": "ativo",
        "historico": [],
    },
    {
        "id": 3,
        "nome": "Pedro Oliveira",
        "faixa": "verde",
        "faixaNome": "Verde",
        "entrada": "2020",
        "status": "ativo",
        "historico": [],
    },
    {
        "id": 4,
        "nome": "Lucas Ferreira",
        "faixa": "marrom",
        "faixaNome": "Marrom",
        "entrada": "2018",
        "status": "inativo",
        "historico": [],
    },
]

# Limite simples de tentativas de login (em memória, por endereço).
MAX_TENTATIVAS, JANELA = 5, 300
tentativas = {}

# Usado quando o e-mail não existe, para o tempo de resposta não denunciar isso.
HASH_FALSO = generate_password_hash("senha-inexistente")


def erro(mensagem, status):
    return jsonify(sucesso=False, mensagem=mensagem), status


def pagina(nome):
    return send_from_directory(PUBLIC_DIR, nome)


@app.route("/")
def inicio():
    return pagina("index.html")


@app.route("/estudos.html")
def estudos():
    return pagina("estudos.html") if session.get("usuario") else redirect("/Login.html")


@app.route("/usuario.html")
def perfil():
    return pagina("usuario.html") if session.get("usuario") else redirect("/Login.html")


@app.route("/api/alunos")
def alunos():
    if not session.get("usuario"):
        return erro("Faça login para ver os alunos.", 401)
    return jsonify(ALUNOS)


@app.route("/api/login", methods=["POST"])
def login():
    dados = request.get_json(silent=True)
    if not isinstance(dados, dict):
        return erro("Dados de login não enviados.", 400)

    email, senha = dados.get("email"), dados.get("senha")
    if (
        not isinstance(email, str)
        or not isinstance(senha, str)
        or not email
        or not senha
    ):
        return erro("Informe e-mail e senha.", 400)

    ip, agora = request.remote_addr, time.time()
    recentes = [t for t in tentativas.get(ip, []) if agora - t < JANELA]
    if len(recentes) >= MAX_TENTATIVAS:
        return erro("Muitas tentativas. Aguarde 5 minutos.", 429)

    try:
        with conectar_banco() as conexao, conexao.cursor() as cursor:
            cursor.execute(
                "SELECT id, nome, email, senha, tipo FROM usuarios"
                " WHERE lower(email) = lower(%s)",
                (email.strip(),),
            )
            usuario = cursor.fetchone()
    except psycopg.Error:
        app.logger.exception("Erro no PostgreSQL")
        return erro("Erro ao acessar o banco de dados.", 500)

    senha_ok = check_password_hash(usuario[3] if usuario else HASH_FALSO, senha)
    if not usuario or not senha_ok:
        tentativas[ip] = recentes + [agora]
        return erro("E-mail ou senha incorretos.", 401)

    tentativas.pop(ip, None)
    session.clear()
    session.permanent = True
    session["usuario"] = {
        "id": usuario[0],
        "nome": usuario[1],
        "email": usuario[2],
        "tipo": usuario[4],
    }
    return jsonify(sucesso=True, mensagem="Login realizado com sucesso.")


@app.route("/api/sessao")
def sessao():
    usuario = session.get("usuario")
    return jsonify(logado=bool(usuario), **(usuario or {}))


@app.route("/api/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify(sucesso=True, mensagem="Logout realizado com sucesso.")


@app.after_request
def cabecalhos(resposta):
    resposta.headers["X-Content-Type-Options"] = "nosniff"
    resposta.headers["X-Frame-Options"] = "DENY"
    resposta.headers["Referrer-Policy"] = "same-origin"
    return resposta


if __name__ == "__main__":
    print("Site: http://127.0.0.1:5000")
    app.run(host="127.0.0.1", port=5000, debug=False)
