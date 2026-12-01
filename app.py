from backEnd.app import app, ARQUIVO_PRODUTOS, ARQUIVO_USUARIOS, ler_produtos, ler_usuarios

if __name__ == '__main__':
    app.run(port=5000, debug=True)
