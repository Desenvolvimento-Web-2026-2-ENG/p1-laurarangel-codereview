# Code Review — P1 Desenvolvimento Web

- **Aluno(a):** Laura Maria Luiz Freitas Rangel
- **Matrícula:** 202121250040
- **Versão do Projeto:** Versão B (Painel de Laboratórios de Engenharia)
- **Data da Entrega:** 23/12/2026

> **Instruções:** Documente abaixo cada problema encontrado no projeto-base. Inclua evidências reais (prints do DevTools, saídas de `curl`, erros no Console) salvas na pasta `evidencias/` e referenciadas aqui.

---

## Apontamento 1 — Cabeçalho Content-Type incorreto na AP
- **Arquivo e Linha:** `server.mjs` (linha 69)
- **Eixo Temático:** (HTTP)
- **Severidade:** (Moderado)
- **Diagnóstico e Impacto:** A rota /api/equipamentos retorna os dados dos equipamentos utilizando JSON.stringify(), porém define o cabeçalho Content-Type como text/html; charset=utf-8.
- Isso representa uma inconsistência entre o tipo de conteúdo declarado pelo servidor e o formato real da resposta. O cabeçalho correto deveria ser application/json; charset=utf-8, permitindo que clientes HTTP identifiquem adequadamente o conteúdo recebido.
- 
- **Evidência:** ![Evidencia no terminal normal](./evidencias/Contente-TypeEmTXTBarraHTML.png)
- ![Evidencia no navegador](./evidencias/.Contente-TypeEmTXTBarraHTML2png) 
- **Correção Proposta:**
```javascript
   res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
```

---

## Apontamento 2 — Tratamento incorreto de erros na leitura de arquivos
- **Arquivo e Linha:**  `server.mjs` (linhas 41-54) 
- **Eixo Temático:**(WEB) 
- **Severidade:** (Moderada)
- **Diagnóstico e Impacto:** A função enviarArquivo() é responsável por ler e entregar arquivos estáticos ao navegador. Quando ocorre um erro na leitura do arquivo, o servidor responde com o status "200 OK" mesmo não conseguindo entregar o arquivo.
- O que deveria ser feito era um "404 Not Found"
- **Evidência:**![Evidencia 200 OK sem pedir arquivo](./evidencias/servidorRespondendoCom200OK.png)
-  Terminal: "[...] Transfer-Encoding: chunked
Arquivo solicitado não existe."
- **Correção Proposta:**
```text
// Insira aqui o trecho de código corrigido
```

---

## Apontamento 3 — Tratamento incorreto de erros na leitura de arquivos
- **Arquivo e Linha:**  `server.mjs` (linha 69) 
- **Eixo Temático:**(WEB) 
- **Severidade:** (Moderada)
- **Diagnóstico e Impacto:** 
- **Evidência:** 
- **Correção Proposta:**
```text
// Insira aqui o trecho de código corrigido
```

---


## Apontamento 4 — Tratamento incorreto de erros na leitura de arquivos
- **Arquivo e Linha:**  `server.mjs` (linha 69) 
- **Eixo Temático:**(WEB) 
- **Severidade:** (Moderada)
- **Diagnóstico e Impacto:** 
- **Evidência:** 
- **Correção Proposta:**
```text
// Insira aqui o trecho de código corrigido
```

---

## Apontamento 5 — Tratamento incorreto de erros na leitura de arquivos
- **Arquivo e Linha:**  `server.mjs` (linha 69) 
- **Eixo Temático:**(WEB) 
- **Severidade:** (Moderada)
- **Diagnóstico e Impacto:** 
- **Evidência:** 
- **Correção Proposta:**
```text
// Insira aqui o trecho de código corrigido
```

---


## Apontamento 6 — Tratamento incorreto de erros na leitura de arquivos
- **Arquivo e Linha:**  `server.mjs` (linha 69) 
- **Eixo Temático:**(WEB) 
- **Severidade:** (Moderada)
- **Diagnóstico e Impacto:** 
- **Evidência:** 
- **Correção Proposta:**
```text
// Insira aqui o trecho de código corrigido
```

---


## Apontamento 7 — Tratamento incorreto de erros na leitura de arquivos
- **Arquivo e Linha:**  `server.mjs` (linha 69) 
- **Eixo Temático:**(WEB) 
- **Severidade:** (Moderada)
- **Diagnóstico e Impacto:** 
- **Evidência:** 
- **Correção Proposta:**
```text
// Insira aqui o trecho de código corrigido
```

---

## Apontamento 8 — Tratamento incorreto de erros na leitura de arquivos
- **Arquivo e Linha:**  `server.mjs` (linha 69) 
- **Eixo Temático:**(WEB) 
- **Severidade:** (Moderada)
- **Diagnóstico e Impacto:** 
- **Evidência:** 
- **Correção Proposta:**
```text
// Insira aqui o trecho de código corrigido
```

---
