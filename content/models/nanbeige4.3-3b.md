---
title: Nanbeige4.3-3B
description: "Modelo denso de Nanbeige LLM Lab (BOSS Zhipin) publicado el 9-10 de diciembre de 2026 en Nanbeige/Nanbeige4.3-3B. Mantiene la arquitectura looped transformer…"
tags:
  - modelos
  - denso
  - solo-texto
  - contexto-largo
  - retirado
---

Modelo denso de [Nanbeige LLM Lab](https://huggingface.co/Nanbeige) (BOSS Zhipin) publicado el 9-10 de diciembre de 2026 en [Nanbeige/Nanbeige4.3-3B](https://huggingface.co/Nanbeige/Nanbeige4.3-3B). Mantiene la arquitectura *looped transformer* de Nanbeige4.2-3B (22 capas de pesos ejecutadas dos veces) y añade una destilación on-policy (OPD) desde el Nanbeige4.3-33B más RL. Con 4,17B totales (3B sin embeddings) es el modelo de menos de 20B con mejor índice de Artificial Analysis en el momento de su lanzamiento.

> [!abstract] De un vistazo
> **Parámetros:** 4,17B totales (3B sin embeddings), denso con looped transformer
> **Contexto:** 524.288 tokens (512K)
> **Modalidad:** solo texto (inglés y chino)
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-11):** probado y retirado (reevaluado con DFlash2 y retirado de nuevo). Se borró el GGUF (2,60 GiB). La arquitectura `nanbeige` expande 22 bloques en 44 slots de atención, así que la KV cuesta ~176 KiB/token en f16: 26K de contexto con f16, 49K con q8_0 y 80K con q4_0. Además lee los pesos dos veces por token y rinde como un ~7B en ancho de banda. Con DFlash2 la velocidad sube 2,1-4,4× pero el borrador recorta el contexto y a 128K no cabe. La receta queda en `scripts/model-params.sh` por si se vuelve a descargar; el informe y los datos se conservan en `results/agents/nanbeige43-20261209/`.

## Highlights

- **Looped transformer**: 22 capas de pesos que se ejecutan dos veces (44 aplicaciones por token). El coste es el doble de lecturas de pesos, no el doble de parámetros.
- **4,17B totales / 3B no-embedding**, denso, texto solo, 524.288 tokens de contexto nativo y modos thinking / no-thinking.
- **OPD desde el 33B**: destilación on-policy entre SFT y RL, centrada en los turnos donde el modelo pequeño se equivoca y el profesor acierta.
- **Líder en su clase**: 15 en el AA Intelligence Index v5.0.2 (el mejor open weights de menos de 20B en el lanzamiento) y 281,4 en Progress Index v1, por delante de MiniCPM5-15B (11 / 264,2) y K2-Horizon-3.7B (8 / 238,8).
- **Agentes y tool use**: 10/10 en las sondas de ia-lab (forzada, automática con seguimiento, dos en paralelo, no llamar), con y sin system prompt, y también con thinking. En calidad conversacional es muy verboso.

## Detalle técnico

| | |
|---|---|
| Capas | 22 capas de pesos × 2 pasadas = 44 slots de atención efectivos |
| Contexto extendido | no aplica; el nativo ya es 512K |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio (GGUF) |

## Resumen esquemático de benchmarks

Valores del vendor (thinking, `preserve_thinking=true`) frente a los modelos de su clase. Escala 0–100 salvo donde se indique:

| Benchmark | Nanbeige4.3-3B | Spark-X2.6-4B | Qwen3.5-9B | MiniCPM5-15B-A2.5B |
|---|---:|---:|---:|---:|
| Terminal-Bench 2.1 | **68,57** | 65,17 | 29,20 | 50,20 |
| Terminal-Bench 4.1 | **12,15** | 1,52 | 0,00 | 0,00 |
| SWE-Atlas-QnA | **41,10** | 20,16 | 8,06 | 19,35 |
| SWE-bench Pro | **67,85** | 54,30 | 33,80 | 45,55 |
| DeepSWE | **21,24** | 0,00 | 0,00 | 0,00 |
| NL2Repo | **39,11** | 33,91 | 19,70 | 28,68 |

Lectura rápida: el resultado es sorprendente para 3B no-embedding, sobre todo en tareas de terminal y código profundo donde los modelos de 9-15B se quedan cerca de cero. La contrapartida es que el modelo es extremadamente verboso (121k tokens por tarea en AA) y que su KV es carísima para el tamaño, lo que limita la ventana práctica en 8 GB.

### Artificial Analysis

- **AA Intelligence Index v5.0.2: 15** (consultado el 2026-12-09), el mejor open weights de menos de 20B en su lanzamiento.
- **AA Progress Index v1: 281,4**.
- **Histórico:** no hay valor v4.3.2 porque el modelo es de diciembre.

## Pruebas locales en ia-lab

Equipo: RTX 5060 Laptop de 8 GB, 32 GB de RAM y llama.cpp `7c02357`. GGUF oficial Q4_K_M (2,60 GiB, SHA256 `13e6af49…23c67d8`). La arquitectura `nanbeige` expande 22 bloques en 44 capas efectivas que comparten pesos pero tienen KV propia: ~176 KiB/token en f16.

| Perfil | `-c` | KV | @8K prefill/gen | @24K | @48K | @65K | Recall | VRAM libre |
|---|---|---|---:|---:|---:|---:|---:|---:|
| **Rápido (defecto)** | 24.576 | f16 | 1.618 / **44,7** | 938 / **33,1** | — | — | 3/3 | 586 MiB |
| **Equilibrado** | 49.152 | q8_0 | 1.542 / 32,8 | 902 / 19,3 | 596 / 12,3 | — | 3/3 | 490 MiB |
| **Hermes 80K** | 81.920 | q4_0 | 1.554 / **23,5** | 908 / 11,1 | — | 448 / 4,6 | 3/3 | 856 MiB |

Los 512K nativos no son alcanzables con 8 GB: 26K con KV f16, 49K con q8_0 y 80K con q4_0 (98.304 ya no arranca). Cuantizar la KV no daña el recall (3/3 hasta 78K) pero hunde la generación a la misma profundidad de 24K: 33,1 t/s f16, 19,3 q8_0 y 11,1 q4_0; el prefill apenas cambia. Flash Attention suma un 30 % de prefill (2.439 vs 1.883 t/s) y el lote no influye.

Calidad con el muestreo del autor: **14/16 con thinking** (solo falla la normalización de horas) frente a **2/16 sin thinking**, 13/16 de Qwen4 IQ4 y 13/16 de Spark-X2.6-4B en el mismo subconjunto. En los 54 casos directos da 23/54 estrictos y 27/54 de contenido (Qwen4 32/38, Spark 27/30): es muy verboso y añade análisis a respuestas que pedían solo el resultado. Tool-calling **10/10** en las sondas, con y sin system prompt y también con thinking. Sin system prompt la plantilla inyecta un prompt en chino y puede negarse en chino; conviene servir siempre con system prompt en español.

Frente a Spark-X2.6-4B, Nanbeige es 1,5-1,8× más lento (55,1 vs 80,4 t/s corto) y tiene menos ventana práctica, pero recupera 3 claves distintas a 24K donde Spark da 1/3 y gana el subconjunto de razonamiento.

### Nanbeige4.3-3B + DFlash2 (2026-12-11)

Se probó el borrador oficial `Nanbeige4.3-3B-Dflash2-Q4_K_M.gguf` (490 MB, 5 capas) con `--spec-type draft-dflash2 --spec-draft-n-max 7` y build `7c02357`. La decodificación especulativa sube mucho, pero el borrador ocupa ~0,9-1,1 GB y recorta el contexto:

| Perfil | Contexto | Baseline tg | + DFlash2 tg | Ganancia |
|---|---:|---:|---:|---:|
| Corto (512) | 8K | 53,2 t/s | **138,1 t/s** | 2,60× |
| 8K f16 | 16K | 45,1 t/s | **98,2 t/s** | 2,18× |
| 16K f16 | 18K | 38,3 t/s | **79,7 t/s** | 2,08× |
| 24K q8 | 26,6K | 19,4 t/s | **58,0 t/s** | 2,99× |
| 30K q8 | 32,8K | 17,0 t/s | **36,0 t/s** | 2,12× |
| 45K q4 | 49,2K | 6,8 t/s | **29,9 t/s** | 4,40× |

El prefill apenas cambia (0 a −4,5 %), recall 3/3 en todos los perfiles, calidad y tools equivalentes al baseline (tools 10/10; thinking 15/16 frente a 14/16), aunque el texto greedy no sale byte a byte idéntico. A 128K no cabe ni con DFlash2 (65K con q4 ya da OOM) y a ≤32K hay alternativas más rápidas con más contexto, así que los GGUF se borraron el 2026-12-11.

## Configuración recomendada

- **Sampling**: el del autor (thinking); `temperature=0.7`, `top_p=0.95` para no-thinking.
- **Contexto**: 24K f16 es el perfil rápido; 49K q8_0 el equilibrado; 80K q4_0 solo para Hermes/lectura, con generación de 11-23 t/s.
- **System prompt**: siempre en español; sin él la plantilla puede inyectar un prompt en chino.
- **Herramientas**: XML tipo Qwen3-Coder; funciona con y sin thinking, pero el caso "no llames" falla por exceso de explicación.

```bash
# Perfil rápido de 24K (histórico)
llama-server -m Nanbeige4.3-3B-Q4_K_M.gguf \
  -ngl 99 -fa on -c 24576 -b 2048 -ub 512 --jinja \
  --temp 0.7 --top-p 0.95 --port 8080
```

Sources:
- [Nanbeige/Nanbeige4.3-3B en Hugging Face](https://huggingface.co/Nanbeige/Nanbeige4.3-3B)
- [Nanbeige4.3-3B en Artificial Analysis](https://artificialanalysis.ai/models/nanbeige4-3-3b)
- [Nota de lanzamiento de Nanbeige](https://mp.weixin.qq.com/s/Q0tHqVS5GxU3rNl2XHVNng)
- [Informe de Nanbeige4.3-3B en ia-lab](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/nanbeige43-20261209/INFORME.md)
- [A/B de Nanbeige4.3-3B + DFlash2](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/nanbeige43-20261209/INFORME.md)
