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
- **Evidência:** `![Evidencia no terminal normal](./evidencias/Contente-TypeEmTXTBarraHTML.png)` `![Evidencia no navegador](./evidencias/.Contente-TypeEmTXTBarraHTML2png)` 
- **Correção Proposta:**
```javascript
   res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
```

---

## Apontamento 2 — [Título curto do problema]
- **Arquivo e Linha:** 
- **Eixo Temático:** 
- **Severidade:** 
- **Diagnóstico e Impacto:** 
- **Evidência:** 
- **Correção Proposta:**
```text
// Insira aqui o trecho de código corrigido
```

---

*(Duplique o bloco acima para todos os demais apontamentos encontrados.)*
