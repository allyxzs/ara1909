<p align="center"><img src="assets/demo.gif" alt="ARA 1909 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1909 logo" width="120"></p>

# ARA 1909 — Laboratorio de Masa de Pizza

**Hidratación, levadura de fermentación y coberturas por área de pizza — un laboratorio de masa sin conexión.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1909/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1909 planifica la noche de pizza desde las bolitas: porcentajes de panadero para harina, agua y sal; modelo de levadura instantánea que baja el porcentaje cuando la fermentación es más larga o fría; gramos de cobertura escalados por área de pizza contra referencia de 30 cm; consejos de temperatura/tiempo de horno; y cronograma de fermentación con horarios, de la mezcla al estirado.

- Héroe pizza en porciones girando con pepperoni
- Cuentas de masa por bolita: gramos de harina/agua/sal/levadura
- Modelo de % de levadura por horas de fermentación y temperatura
- Coberturas escaladas por área (diámetro vs referencia de 30 cm)
- Cronograma de fermentación con horarios
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo sin conexión determinista, gráfico SVG del propio código

## Interfaz

![ARA 1909](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1909 demo
./bin/ara1909 plan exemplo/pizza.json
./bin/ara1909 grafico assets/grafico.svg
./bin/ara1909 serve   # http://127.0.0.1:19090
make check
```

## Demo determinista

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

## Entrada de ejemplo

[`exemplo/pizza.json`](exemplo/pizza.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1909","porta":19090}`
- `GET /api/demo` → demo result as JSON
- `POST /api/plan` → same JSON shape as the example file, result as JSON

## Pruebas

Las pruebas cubren el núcleo, la API HTTP y la interfaz trilingüe (mismas claves i18n en EN/PT/ES, selector de idioma, tres README enlazados). `make check` también compara el gráfico byte a byte.

## Privacidad

Local-first: el servidor escucha solo en 127.0.0.1, sin red externa, sin CDN, sin telemetría, sin cuentas. Tus datos nunca salen de esta máquina.

## Límites honestos

El porcentaje de levadura es regla práctica para levadura seca instantánea a temperatura ambiente; fermentación en nevera, levadura fresca y masa madre se comportan distinto, y la fuerza de la harina limita la hidratación práctica. Juzga la masa al tacto y hornea por color, no solo por el reloj.

## Licencia

MIT © 2026 allyxzs
