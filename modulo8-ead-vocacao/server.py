#!/usr/bin/env python3
"""Servidor local simples em Python 3 para testar o Módulo 2 EAD."""
import http.server
import socketserver

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Vocação EAD — Módulo 2 rodando em http://localhost:{PORT}")
    httpd.serve_forever()
