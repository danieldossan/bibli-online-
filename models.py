import sqlite3

def criar_tabelas():
    # Conecta-se ou cria o arquivo do banco de dados (banco_biblioteca.db)
    conexao = sqlite3.connect('banco_biblioteca.db')
    cursor = conexao.cursor()
    
    # Cria a tabela de livros se ela ainda não existir
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS livros (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT NOT NULL,
            autor TEXT NOT NULL
        )
    ''')
    
    conexao.commit()
    conexao.close()
    print("Tabelas criadas com sucesso!")