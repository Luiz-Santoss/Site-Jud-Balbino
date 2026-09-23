import os

from flask import Flask, jsonify, send_from_directory

# =========================================================
# PROJETO DE JUDÔ BALBINO
# SERVIDOR FLASK
# =========================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(__name__, static_folder=BASE_DIR, static_url_path="")


# =========================================================
# DADOS DOS ALUNOS
# =========================================================

alunos = [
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


# =========================================================
# PÁGINA INICIAL
# =========================================================


@app.route("/")
def inicio():
    return send_from_directory(BASE_DIR, "index.html")


# =========================================================
# API DE ALUNOS
# =========================================================


@app.route("/api/alunos")
def obter_alunos():
    return jsonify(alunos)


# =========================================================
# OUTRAS PÁGINAS HTML
# =========================================================


@app.route("/<pagina>.html")
def outras_paginas(pagina):
    arquivo = f"{pagina}.html"

    caminho = os.path.join(BASE_DIR, arquivo)

    if os.path.isfile(caminho):
        return send_from_directory(BASE_DIR, arquivo)

    return "Página não encontrada", 404


# =========================================================
# ARQUIVOS DO SITE
# =========================================================


@app.route("/<path:arquivo>")
def arquivos(arquivo):
    caminho = os.path.join(BASE_DIR, arquivo)

    if os.path.isfile(caminho):
        return send_from_directory(BASE_DIR, arquivo)

    return "Arquivo não encontrado", 404


# =========================================================
# INICIAR SERVIDOR
# =========================================================

if __name__ == "__main__":
    print()
    print("=" * 55)
    print("🥋 PROJETO DE JUDÔ BALBINO")
    print("🚀 SERVIDOR FLASK INICIADO")
    print("=" * 55)
    print()
    print("🌐 Site: http://127.0.0.1:5000")
    print("👥 API:  http://127.0.0.1:5000/api/alunos")
    print()
    print("Pressione CTRL+C para parar o servidor.")
    print("=" * 55)
    print()

    app.run(debug=True)
