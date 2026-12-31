---
title: ChatMind
emoji: "🤖"
colorFrom: "blue"
colorTo: "green"
sdk: docker
app_file: "Dockerfile"
pinned: false
---

# ChatMind

[![CI](https://github.com/AK270802/ChatMind/actions/workflows/ci.yml/badge.svg)](https://github.com/AK270802/ChatMind/actions/workflows/ci.yml)

A trading journal that analyses past trades and gives AI coaching on them. It is not financial advice.

## Features

- **Trade Journal**: Track and analyze your trades with detailed metrics
- **AI Analysis**: Get AI-powered insights and recommendations for your trading performance
- **Social Features**: Share trade stories, follow other traders, and build a community
- **Broker Integration**: Connect with popular trading platforms (Zerodha, ICICI Direct, etc.)
- **Gamification**: Earn badges, compete on leaderboards, and track achievements
- **Mentor Marketplace**: Connect with trading mentors and book sessions

## Architecture

```mermaid
flowchart LR
  CSV[CSV or broker import] --> API[Express API] --> DB[(PostgreSQL)]
  UI[React client] --> API
  API --> Stats[Statistical insights]
  API --> Router[Model client] --> LLM[Hosted or local models]
```

## Design decisions

| Decision | Why |
|---|---|
| One client interface over several model providers | Providers can be swapped without changing features |
| Trade statistics computed in code | Numbers do not depend on a model |
| Separate coach personas and prompt templates | Tone can change without touching analysis |

## Current limits

- AI responses are not schema-validated or checked against the trade data, so the model can state figures that are wrong.
- Insight confidence scores are fixed rules, not calibrated probabilities.
- There is no evaluation set yet.

## Roadmap

Finishing ChatMind is on my current list.

1. Expand automated test coverage.
2. Require structured answers that cite trade IDs, and reject numbers that do not match the database.
3. Build a question set with known answers and report accuracy and refusal rate.
4. Add screenshots.

## Quick start

```bash
npm ci
export DATABASE_URL=... SESSION_SECRET=... JWT_SECRET=...
npm run db:push && npm run dev
```

## Tests

`npm test` runs the CSV import unit tests. CI runs them and the production build.

**Stack:** React, TypeScript, Vite, Express, PostgreSQL, Drizzle, Tailwind
