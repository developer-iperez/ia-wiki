---
title: Inkling 2 Mini
description: "Modelo multimodal de Thinking Machines Lab publicado el 20 de noviembre de 2026 en thinkingmachines/Inkling-2-Mini. Es un transformer looped: las 12 capas…"
tags:
  - modelos
  - moe
  - multimodal
  - contexto-largo
  - retirado
---

Modelo multimodal de [Thinking Machines Lab](https://thinkingmachines.ai/) publicado el 20 de noviembre de 2026 en [thinkingmachines/Inkling-2-Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini). Es un transformer *looped*: las 12 capas centrales se ejecutan tres veces con los mismos pesos, de modo que 24 capas físicas producen 48 aplicaciones por token. Está pensado para agentes de largo horizonte y código en un portátil o una GPU de 24 GB.

> [!abstract] De un vistazo
> **Parámetros:** 26,4B totales; 3,4B activos únicos, 5,4B efectivos con tres pasadas por el bloque looped
> **Contexto:** 1.048.576 tokens (1M)
> **Modalidad:** texto + imagen (entrada); salida solo texto
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-04):** probado y retirado para liberar espacio. En la RTX 5060 Laptop 8 GB + 32 GB de RAM el perfil de 128K con expertos en CPU dio solo 16,4 t/s de generación a 8K; su calidad es alta, pero el coste de inferencia no compensa frente a Qwen4 o Qwen3.6.

## Highlights

- **Looped transformer**: 24 capas de pesos, con las 12 centrales repetidas 3 veces → 48 aplicaciones por token. El vendor estima 26,4B totales, 3,4B activos únicos y 5,4B efectivos contando el bucle.
- **MoE disperso**: 8 de 128 expertos por token en cada capa; atención híbrida local/global; torre de visión para imagen.
- **1M de contexto nativo** y soporte NVFP4 / MXFP8; el checkpoint principal son ~20 GB en BF16.
- **Agentes y código**: lidera su clase en DeepSWE v1.1 (48,2 %), SWE-bench Pro v2 Hard (77,9 %), Terminal-Bench 2.1 (71,6 %) y Vibe Code Bench (77,9 %) según el vendor, y empata con Qwen3.8-27B en el AA Intelligence Index (20).
- **Multimodal texto + imagen**, licencia Apache 2.0; pensado para Tinker, Ollama, DGX Spark y GPUs de 24 GB.

## Parámetros, contexto y tipo de inferencia

| | |
|---|---|
| Parámetros | 26,4B totales; 3,4B activos únicos, 5,4B efectivos con tres pasadas por el bloque looped |
| Capas | 24 físicas (12 centrales × 3 = 48 aplicaciones); MoE 8 de 128 expertos por capa |
| Contexto nativo | 1.048.576 tokens (1M) |
| Contexto extendido | no aplica; el nativo ya es 1M |
| Modalidad | texto + imagen (entrada); salida solo texto |
| Licencia | Apache 2.0 |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio (GGUF de Unsloth), Tinker |

## Resumen esquemático de benchmarks

Valores del vendor (thinking, muestreo por defecto) y de Artificial Analysis. La tabla mezcla evaluaciones independientes y autoinformadas:

| Benchmark | Inkling 2 Mini | Qwen3.8-27B | Gemma 4 31B |
|---|---:|---:|---:|
| AA Intelligence Index v5.0.2 | **20** | 20,1 | 4,4 |
| AA Progress Index v1 | **299,7** | 298,4 (xhigh) | 252,8 |
| DeepSWE v1.1 | **48,2 %** | 42,2 % | 0,3 % |
| SWE-bench Pro v2 Hard | **77,9 %** | 73,8 % | 14,2 % |
| Terminal-Bench 2.1 | 71,6 % | **73,0 %** | 43,4 % |
| Vibe Code Bench v1.1 | **77,9 %** | 64,9 % | — |
| BrowseComp (con compactación) | **79,0 %** | 61,6 % | 37,0 % |
| MCP Atlas | **82,7 %** | 77,3 % | 54,2 % |
| LongBench v2 | 66,9 % | — | — |
| AA-LCR v1.1 | 80 % | — | — |

Lectura rápida: el bucle le da calidad de un 27B con solo 3,4B de pesos activos únicos, y es especialmente fuerte en código agéntico y uso de herramientas. El precio es el cómputo: tres pasadas por las capas centrales y una velocidad local baja en 8 GB; además es muy verboso (152k tokens por tarea en AA).

### Artificial Analysis

- **AA Intelligence Index v5.0.2: 20** (consultado el 2026-12-09).
- **AA Progress Index v1: 299,7**, la misma escala que usa la tabla de esta wiki.
- **Histórico:** no hay valor v4.3.2 porque el modelo es posterior.

## Pruebas locales en ia-lab

Equipo: RTX 5060 Laptop de 8 GB, 32 GB de RAM y llama.cpp con CUDA `918fe46`. Se probó `Inkling-2-Mini-UD-Q4_K_XL.gguf` (16,42 GiB) y el borrador `dspark-Inkling-2-Mini-Q8_0.gguf` (481 MiB).

El perfil equilibrado de **128K FP16** usaba expertos en CPU, `--no-op-offload`, `-b 128 -ub 128` y 8 hilos. A 8.047 tokens dio **38,92 t/s de prefill y 16,40 t/s de generación**, y se verificó recuperación a 16.047 tokens. El perfil con `-ub 512` reducía el margen de VRAM. DSpark con dos propuestas dio **17,30 t/s** en una petición corta y dejó **383 MiB** libres.

No se llegó a probar el 1M nativo: el cuello de botella es la velocidad, no la ventana. El modelo se retiró el 2026-12-04 junto con Groot y Gemma 4 26B para liberar disco.

## Configuración recomendada

- **Sampling**: `temperature=1.0` según la ficha; el resto de parámetros no están documentados. Para agentes, usar el sampling del harness.
- **Contexto**: 128K con FP16 y expertos en CPU; el 1M requiere mucha más RAM/VRAM y no se probó.
- **DSpark**: dos propuestas dan una ganancia modesta (~5 %) a cambio de 383 MiB libres; no compensa en 8 GB.

```bash
# Perfil de 128K probado (histórico)
llama-server -m Inkling-2-Mini-UD-Q4_K_XL.gguf \
  -ngl 99 --cpu-moe --no-op-offload -fa on -c 131072 \
  -b 128 -ub 128 -t 8 --jinja --port 8080
```

Sources:
- [thinkingmachines/Inkling-2-Mini en Hugging Face](https://huggingface.co/thinkingmachines/Inkling-2-Mini)
- [Model card de Inkling 2 Mini](https://thinkingmachines.ai/model-card/inkling-2-mini/)
- [Anuncio de Inkling 2 Mini](https://thinkingmachines.ai/news/inkling-2-mini/)
- [Pruebas de Inkling 2 Mini en ia-lab](https://github.com/developer-iperez/ia-lab/tree/main/results/agents/inkling2-mini-20261129)
