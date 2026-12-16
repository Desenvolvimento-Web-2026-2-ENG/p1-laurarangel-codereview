import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, 'public');

// Configuração de porta via variável de ambiente (padrão 3001)
const PORT = process.env.PORT || 3001;

const EQUIPAMENTOS_INICIAIS = [
  {
    id: 101,
    nome: 'Osciloscópio Digital 100MHz',
    laboratorio: 'Lab. Eletrônica I',
    responsavel: 'eletronica@eng.edu.br'
  },
  {
    id: 102,
    nome: 'Analisador Lógico 16 Canais',
    laboratorio: 'Lab. Sistemas Embarcados',
    responsavel: 'embarcados@eng.edu.br'
  },
  {
    id: 103,
    nome: 'Switch Gerenciável L3',
    laboratorio: 'Lab. Redes de Computadores',
    responsavel: 'redes@eng.edu.br'
  }
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/plain; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

function enviarArquivo(res, caminho) {
  const extensao = path.extname(caminho);
  const tipo = MIME_TYPES[extensao] || 'application/octet-stream';

  fs.readFile(caminho, (err, conteudo) => {
    if (err) {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Arquivo solicitado não existe.');
      return;
    }
    res.writeHead(200, { 'Content-Type': tipo });
    res.end(conteudo);
  });
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host}`);
  const rota = urlObj.pathname;

  // Página de informações do painel
  if (rota === '/info' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('<h1>Painel de Laboratórios</h1><p>Inventário de bancadas e equipamentos de Engenharia.</p>');
    return;
  }

  // Endpoint JSON de equipamentos
  if (rota === '/api/equipamentos' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(JSON.stringify(EQUIPAMENTOS_INICIAIS));
    return;
  }

  // Entrega de arquivos estáticos
  if (rota === '/' && req.method === 'GET') {
    enviarArquivo(res, path.join(PUBLIC_DIR, 'index.html'));
    return;
  }

  if ((rota === '/styles.css' || rota === '/app.js') && req.method === 'GET') {
    enviarArquivo(res, path.join(PUBLIC_DIR, rota.slice(1)));
    return;
  }

  // Fallback genérico
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Rota não encontrada no servidor.');
});

server.listen(PORT, () => {
  console.log(`Servidor Versão B rodando em http://localhost:${PORT}`);
});
