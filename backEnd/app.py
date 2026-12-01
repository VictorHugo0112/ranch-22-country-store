import sys
import os

# Adiciona o diretorio raiz do projeto para importar o app Flask unificado
DIRETORIO_RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if DIRETORIO_RAIZ not in sys.path:
    sys.path.insert(0, DIRETORIO_RAIZ)

from app import app, ARQUIVO_PRODUTOS, ARQUIVO_USUARIOS, ler_produtos, ler_usuarios

if __name__ == '__main__':
    print("=" * 60)
    print("  RANCH 22 COUNTRY STORE — FLASK SERVER")
    print("=" * 60)
    print("  * Servidor web e API disponiveis em: http://127.0.0.1:5000")
    print("=" * 60)
    app.run(host='0.0.0.0', port=5000, debug=True)
