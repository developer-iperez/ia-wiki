---
title: Spark-X2.6-4B
description: "Modelo denso de SparkLLM / XHToken publicado en XHToken/Spark-X2.6-4B el 19 de octubre de 2026. Es el sucesor del Spark-X2.5-4B con la misma arquitectura y…"
tags:
  - modelos
  - denso
  - solo-texto
  - contexto-largo
  - instalado
---

Modelo denso de [SparkLLM / XHToken](https://huggingface.co/XHToken) publicado en [XHToken/Spark-X2.6-4B](https://huggingface.co/XHToken/Spark-X2.6-4B) el 19 de octubre de 2026. Es el sucesor del Spark-X2.5-4B con la misma arquitectura y un post-entrenamiento nuevo, orientado a agentes on-device, tool calling, navegación web y código en una GPU modesta.

> [!abstract] De un vistazo
> **Parámetros:** 4,11B densos (BF16)
> **Contexto:** 1.048.576 tokens (1M)
> **Modalidad:** solo texto (inglés y chino)
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-11-24):** instalado como 4B de referencia para agentes y contexto largo. Q4_K_M (3,30 GiB) se conserva; Q8_0 se retiró el 2026-11-26 para liberar espacio. La ficha de pruebas está en `results/agents/spark-x26-20261124/`.

## Highlights

- **Misma arquitectura que X2.5, mejores datos**: 4,11B densos, 36 capas con atención híbrida 3:1 (27 capas de ventana deslizante y 9 de atención completa). El salto viene del post-entrenamiento, no del tamaño.
- **Contexto nativo de 1M tokens**: 1.048.576 posiciones en la configuración. En la práctica, el KV completo a 1M costaría ~38,7 GB; en el portátil se han verificado perfiles de 65K a 262K.
- **Tres niveles de pensamiento**: `none`, `low` y `high`. En `high` es donde se midieron los benchmarks del vendor; `none` desactiva el bloque de razonamiento.
- **Fuerte en agentes y código para su tamaño**: BFCL-V4 71,8, τ²-bench 86,9, MCP-Atlas 62,4, BrowseComp 53,1 y SWE-bench Verified 62,8 según el vendor, por encima de varios 9B.
- **Solo texto**, inglés y chino, licencia Apache 2.0 y GGUF oficial para llama.cpp/Ollama/LM Studio.

## Parámetros, contexto y tipo de inferencia

| | |
|---|---|
| Parámetros | 4,11B densos (BF16) |
| Capas | 36: 27 de atención con ventana deslizante + 9 de atención completa (3:1) |
| Contexto nativo | 1.048.576 tokens (1M) |
| Contexto extendido | no aplica; el nativo ya es 1M |
| Modalidad | solo texto (inglés y chino) |
| Licencia | Apache 2.0 |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp, Ollama, LM Studio, MLX, Ascend NPU |

## Resumen esquemático de benchmarks

Valores del vendor en modo thinking `high`; algunas cifras de los rivales proceden de sus propias model cards (marcadas con `*` en la tabla original). Escala 0–100:

| Benchmark | Spark-X2.6-4B | Spark-X2.5-4B | Qwen3.5-9B | Qwen3.5-4B |
|---|---:|---:|---:|---:|
| BFCL-V4 (tool calling) | **71,8** | 65,1 | 66,1* | 50,3* |
| τ²-bench (agentes) | **86,9** | 75,1 | 79,1* | 79,9* |
| MCP-Atlas (MCP) | **62,4** | 54,6 | 47,4* | 40,8* |
| BrowseComp (web) | **53,1** | 40,9 | 8,3 | 14,3 |
| SWE-bench Verified | **62,8** | 41,6 | 53,1* | 38,8* |
| SWE-bench Pro | **54,3** | 44,4 | 33,8* | 29,4* |
| AIME 2026 | 91,2 | 90,7 | 88,2 | 83,0 |
| GPQA Diamond | 77,1 | 73,7 | **81,7*** | 76,2 |
| IFEval | 93,6 | 93,0 | 91,5 | 89,8 |
| MRCR v2 512K–1M | 26,0 | 2,9 | **34,3** | 12,2 |

Lectura rápida: el salto grande está en agentes, tool use, navegación y código (SWE-bench Verified +21 puntos sobre X2.5), donde iguala o supera a modelos de 9B. En conocimiento puro y recuperación a 1M sigue por debajo de Qwen3.5-9B; el "1M de contexto" no equivale a "1M de recall".

### Artificial Analysis

- **Sin entrada en AA**: el modelo no aparece en el catálogo de Artificial Analysis (ni Progress Index v1 ni Intelligence Index v5.0.2).
- **Histórico:** tampoco tenía entrada v4.3.2. La referencia de calidad es la tabla del vendor y las pruebas locales.

## Pruebas locales en ia-lab

Equipo: RTX 5060 Laptop de 8 GB, 32 GB de RAM y llama.cpp b12359, full GPU con `-fa on -b 512 -ub 512 --parallel 1`. Se probaron las dos cuantizaciones oficiales: Q4_K_M (3,30 GiB, conservada) y Q8_0 (4,07 GiB, retirada).

| Pesos / KV | Ventana | VRAM libre | Recall sintético | Observación |
|---|---:|---:|---|---|
| Q8_0 / f16 | 65.536 | 814 MiB | 3/3 a 58.736 | Máxima precisión de pesos y caché. |
| Q8_0 / q8_0 | 98.304 | 783–932 MiB | 3/3 a 88.241 | Más ventana con pesos Q8. |
| Q4_K_M / q8_0 | 131.072 | 1.548 MiB | 3/3 a 117.711 | **Perfil recomendado**; 30,7 t/s tras 111.141 tokens. |
| Q4_K_M / q4_0 | 196.608 | 1.758 MiB | 3/3 a 176.721 | Más margen que 256K. |
| Q4_K_M / q4_0 | 262.144 | 651 MiB | 3/3 a 235.696 | Ventana mayor probada; prefill ~290 s. |

`llama-bench` pp512/tg128: Q4 **4.215 / 80,4 t/s**, Q8 **4.417 / 68,4 t/s**. En 24 preguntas cortas sin thinking, Q8 acertó 23/24 y Q4 22/24 con puntuación estricta; las dos sondas de herramientas funcionaron en ambos. El recall usa un documento sintético repetitivo y no demuestra comprensión general.

## Configuración recomendada

- **Sampling**: `temperature=1.0`, `top_p=0.95`, `top_k=-1` (desactivado).
- **Thinking**: activo por defecto; `high` para matemáticas/código, `low` para equilibrio y `none` para respuestas rápidas (`enable_thinking: false` en la plantilla).
- **Contexto**: 131K con KV Q8 es el mejor equilibrio en 8 GB; 262K con KV Q4 solo para lectura, con prefill de ~290 s.

```bash
# Perfil recomendado de 128K en 8 GB
llama-server -m Spark-X2.6-4B-Q4_K_M.gguf \
  -ngl 99 -fa on -c 131072 -ctk q8_0 -ctv q8_0 \
  -b 512 -ub 512 --parallel 1 --jinja \
  --temp 1.0 --top-p 0.95 --top-k -1 --port 8080
```

Sources:
- [XHToken/Spark-X2.6-4B en Hugging Face](https://huggingface.co/XHToken/Spark-X2.6-4B)
- [Repositorio Spark-X2.6 en GitHub](https://github.com/XHToken/Spark-X2.6)
- [Pruebas de Spark-X2.6 en ia-lab](https://github.com/developer-iperez/ia-lab/tree/main/results/agents/spark-x26-20261124)
