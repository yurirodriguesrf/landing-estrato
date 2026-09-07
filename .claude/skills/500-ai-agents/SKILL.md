---
name: 500-ai-agents
description: Referência para construir agentes AI usando os padrões do repositório ashishpatel26/500-AI-Agents-Projects. Use quando quiser implementar um agente AI, escolher um framework (LangGraph, CrewAI, AutoGen, Agno) ou adaptar um dos 500+ exemplos para o projeto.
---

# 500+ AI Agents Projects — Referência

Fonte: https://github.com/ashishpatel26/500-AI-Agents-Projects

Coleção de 500+ projetos de agentes AI — exemplos funcionais, tutoriais e implementações para LangGraph, CrewAI, AutoGen, Agno e LlamaIndex.

---

## Escolha de Framework

| Framework | Melhor para | Complexidade |
|-----------|-------------|--------------|
| **LangGraph** | Workflows stateful, pipelines RAG, grafos complexos | Alta |
| **CrewAI** | Times com papéis definidos, automação de negócios | Média |
| **AutoGen** | Geração de código, pesquisa, workflows auto-corretivos | Alta |
| **Agno** | Agentes simples, integração de ferramentas, iteração rápida | Baixa |
| **LlamaIndex** | Q&A em documentos, RAG enterprise, pipelines de dados | Média |

**Guia rápido:** iniciando → Agno ou CrewAI · workflows complexos → LangGraph · geração de código → AutoGen

---

## Estrutura de Cada Agente

Cada agente em `agents/<N>-<nome>/` segue o padrão:

```
agents/01-web-research-agent/
├── agent.py          # entrypoint
├── requirements.txt  # dependências isoladas
├── .env.example      # variáveis de ambiente necessárias
├── metadata.yaml     # título, framework, tags, dificuldade
└── README.md         # documentação do agente
```

### Executar qualquer agente

```bash
cd agents/<N>-<nome>
pip install -r requirements.txt
cp .env.example .env  # adicionar chave de API
python agent.py
```

---

## Agentes Disponíveis (21 implementados)

| # | Agente | Framework |
|---|--------|-----------|
| 01 | Web Research Agent | LangGraph |
| 02 | Code Review Agent | — |
| 03 | PDF Q&A Agent | — |
| 04 | SQL Query Agent | — |
| 05 | Email Drafting Agent | — |
| 06 | News Summarizer Agent | — |
| 07 | GitHub Issue Triager | — |
| 08 | Data Analysis Agent | — |
| 09 | Resume Parser Agent | — |
| 10 | Meeting Notes Agent | — |
| 11 | Stock Research Agent | — |
| 12 | Travel Planner Agent | — |
| 13 | Customer Support Agent | — |
| 14 | Social Media Agent | — |
| 15 | Unit Test Generator | — |
| 16 | Documentation Writer | — |
| 17 | Recipe Agent | — |
| 18 | Job Application Agent | — |
| 19 | Competitive Analysis Agent | — |
| 20 | Multi-Agent Debate | — |
| 21 | PII Sanitization Agent | — |

---

## Padrão de metadata.yaml

```yaml
title: nome-do-agente
description: O que o agente faz
author: seu-usuario
language: python
framework: langgraph  # ou crewai, autogen, agno, llamaindex
tags: [tag1, tag2]
industry: general     # ou healthcare, finance, education, etc.
difficulty: beginner  # beginner | intermediate | advanced
llm: gpt-4o-mini
entrypoint: agent.py
requirements: requirements.txt
```

---

## Integração com Next.js/API Routes

Para chamar um agente Python a partir de um projeto Next.js:

```typescript
// app/api/agent/route.ts
export async function POST(req: Request) {
  const { input } = await req.json()
  const res = await fetch('http://localhost:8000/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input }),
  })
  return Response.json(await res.json())
}
```

Exponha o agente Python como API com FastAPI:

```python
from fastapi import FastAPI
app = FastAPI()

@app.post("/run")
async def run(payload: dict):
    result = agent.invoke(payload["input"])
    return {"result": result}
```
