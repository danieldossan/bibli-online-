from flask import Flask, render_template, send_from_directory
import os
from models import criar_tabelas 

app = Flask(__name__)

# Chama a função para criar o banco de dados e as tabelas
criar_tabelas()

@app.route('/')
def home():
    return render_template('index.html')

# Rota para servir arquivos estáticos (CSS, JS, imagens, etc.)
@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory(os.path.dirname(os.path.abspath(__file__)), filename)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
