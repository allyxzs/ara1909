<p align="center"><img src="assets/demo.gif" alt="ARA 1909 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1909 logo" width="120"></p>

# ARA 1909 — Laboratório de Massa de Pizza

**Hidratação, fermento da fermentação e coberturas pela área da pizza — um laboratório de massa offline.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1909/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1909 planeja a noite de pizza a partir das bolinhas: porcentagens de padeiro para farinha, água e sal; modelo de fermento instantâneo que reduz a porcentagem conforme a fermentação fica mais longa ou fria; gramas de cobertura escaladas pela área da pizza contra referência de 30 cm; dicas de temperatura/tempo de forno; e cronograma de fermentação com horários, da mistura à abertura da massa.

- Herói pizza em fatias girando com pepperoni
- Contas da massa por bolinha: gramas de farinha/água/sal/fermento
- Modelo de % de fermento por horas de fermentação e temperatura
- Coberturas escaladas pela área (diâmetro vs referência de 30 cm)
- Cronograma de fermentação com horários
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código

## Interface

![ARA 1909](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1909 demo
./bin/ara1909 plan exemplo/pizza.json
./bin/ara1909 grafico assets/grafico.svg
./bin/ara1909 serve   # http://127.0.0.1:19090
make check
```

## Demo determinística

```text
ARA 1909 — Pizza Dough Lab (demo, 2026-12-18)
4 pizzas x 280g balls = 1120g dough · 65% hydration · soft, airy cornicione range
flour 668.3g · water 434.4g · salt 16.7g · instant yeast 0.6g (0.092% for 24h at 20 C)
diameter 32 cm · topping area factor x1.14 · bake ~7 min at 300 C
tomato sauce    91.2g/pizza · 364.8g total
mozzarella      114g/pizza · 456g total
basil           5.7g/pizza · 22.8g total
olive oil       9.1g/pizza · 36.4g total
18:00 mix and knead
18:30 bulk ferment
16:00 ball and proof
18:00 stretch, top and bake
```

## Entrada de exemplo

[`exemplo/pizza.json`](exemplo/pizza.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1909","porta":19090}`
- `GET /api/demo` → demo result as JSON
- `POST /api/plan` → same JSON shape as the example file, result as JSON

## Testes

Os testes cobrem o núcleo, a API HTTP e a interface trilíngue (mesmas chaves i18n em EN/PT/ES, seletor de idioma, três READMEs linkados). O `make check` também confere o gráfico byte a byte.

## Privacidade

Local-first: o servidor escuta só em 127.0.0.1, sem rede externa, sem CDN, sem telemetria, sem contas. Seus dados nunca saem desta máquina.

## Limites honestos

A porcentagem de fermento é regra prática para fermento seco instantâneo em temperatura ambiente; fermentação na geladeira, fermento fresco e levain se comportam diferente, e a força da farinha limita a hidratação prática. Julgue a massa pelo toque e asse pela cor, não só pelo relógio.

## Licença

MIT © 2026 allyxzs
