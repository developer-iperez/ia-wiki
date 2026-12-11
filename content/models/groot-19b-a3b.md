---
title: Groot-19B-A3B
description: "Modelo de razonamiento de GrootTeam, publicado en GrootTeam/Groot-19B-A3B-261023 el 23 de octubre de 2026. Parte del Qwen3.6-35B-A3B, recorta el MoE de 256 a…"
tags:
  - modelos
  - moe
  - multimodal
  - contexto-largo
  - retirado
---

Modelo de razonamiento de [GrootTeam](https://huggingface.co/GrootTeam), publicado en [GrootTeam/Groot-19B-A3B-261023](https://huggingface.co/GrootTeam/Groot-19B-A3B-261023) el 23 de octubre de 2026. Parte del Qwen3.6-35B-A3B, recorta el MoE de 256 a 128 expertos y lo post-entrena con menos de 0,1B de tokens para agentes, tool use y código. Es un 19B con ~3B activos que aspira a superar a modelos mayores con menos tokens de salida.

> [!abstract] De un vistazo
> **Parámetros:** ~19B totales, ~3B activos (MoE, 128 enrutados + 1 compartido, 8 activos) + 0,4B MTP
> **Contexto:** 262.144 tokens (256K)
> **Modalidad:** texto + imagen (entrada); salida solo texto
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-04):** probado y retirado para liberar espacio, no descartado. Se conservan las recetas y los resultados de Q4 y Q6. En la RTX 5060 Laptop 8 GB + 32 GB de RAM fue más rápido que Qwen3.6 y que los demás modelos de 15-35B probados a 8K (52,4 vs 45,8 t/s), pero su rendimiento cae a 14 t/s a 256K.

## Highlights

- **Qwen3.6 con la mitad de expertos**: 19B totales y ~3B activos, 40 capas (30 de atención lineal y 10 de atención completa), 128 expertos enrutados + 1 compartido, 8 activos por token.
- **Post-entrenamiento mínimo**: menos de 0,1B de tokens de datos abiertos; el resto de la arquitectura, vocabulario y torre de visión es la de Qwen3.6.
- **Contexto de 262.144 tokens** nativo, ampliable a ~1M con YaRN; en local se verificaron 128K con FP16 y 256K con KV Q8.
- **MTP de 0,4B**: el GGUF Q4 oficial integra su propio borrador; con tres propuestas llega a ~98 t/s con el prefijo en caché a 8K.
- **Multimodal texto + imagen**, licencia Apache 2.0 y pesos BF16, FP8, NVFP4 y GGUF.

## Parámetros, contexto y tipo de inferencia

| | |
|---|---|
| Parámetros | ~19B totales, ~3B activos (MoE, 128 enrutados + 1 compartido, 8 activos) + 0,4B MTP |
| Capas | 40: 30 de atención lineal + 10 de atención completa; hidden 2.048 |
| Contexto nativo | 262.144 tokens (256K) |
| Contexto extendido | ~1M con YaRN (documentado en la ficha) |
| Modalidad | texto + imagen (entrada); salida solo texto |
| Licencia | Apache 2.0 |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio (GGUF oficial) |

## Resumen esquemático de benchmarks

Valores del vendor en modo thinking y sampling por defecto (temp 1.0, top_p 0.95, top_k 20), 256K de contexto. La comparación es contra los modelos de los que parte y contra Gemma 4 26B-A4B:

| Benchmark | Groot-19B-A3B | Qwen3.6-35B-A3B | Gemma 4 26B-A4B |
|---|---:|---:|---:|
| Terminal-Bench 2.1 | **52,10** | 43,82 | 26,52 |
| NL2Repo-Bench | **35,65** | 28,77 | 16,55 |
| LongBench v2 | **62,03** | 48,12 | 47,99 |
| Media de 16 benchmarks | **41,44** | 38,08 | 30,05 |
| Tokens de salida vs Qwen3.6 | **−23,1 %** | — | — |

Lectura rápida: el vendor lo presenta como un Qwen3.6 más pequeño, más rápido y con menos tokens de salida, que gana en 12 de sus 16 benchmarks. La letra pequeña es que el recorte de expertos y el post-entrenamiento mínimo pueden costar en conocimiento general; las pruebas locales lo confirman en parte: buen razonamiento y tool calling, pero con tendencia a bucles sin DRY.

### Artificial Analysis

- **Sin entrada en AA**: no hay página para Groot-19B-A3B en Artificial Analysis (ni Progress Index v1 ni Intelligence Index v5.0.2).
- **Histórico:** tampoco tenía valor v4.3.2. La referencia es la tabla del vendor y las pruebas de ia-lab.

## Pruebas locales en ia-lab

Equipo: RTX 5060 Laptop de 8 GB, 32 GB de RAM y llama.cpp con CUDA `918fe46`. Se probaron `Groot-19B-A3B-261023-Q4_K_M.gguf` (10,86 GiB) y `GrootTeam_Groot-19B-A3B-261023-Q6_K_S.gguf` (15,00 GiB), ambos con SHA-256 verificado.

En las mismas 64 sondas sin razonamiento, el Q4 acertó **56** y el Q6 **55**; ambos emitieron la llamada estructurada con la ciudad esperada. En el subconjunto de ocho preguntas con dos semillas, el modo thinking dio **14/16 en Q4 y 13/16 en Q6**, frente a 8/16 y 10/16 en modo directo.

| Configuración | Entrada t/s | Generación t/s | VRAM libre | Recall |
|---|---:|---:|---:|---:|
| Q4, 8.047 tokens, 128K FP16 | **942,2** | **52,4** | — | — |
| Q6, 8.047 tokens, 128K FP16 | 739,4 | 41,2 | — | — |
| Qwen3.6 de referencia, misma sesión | 645,1 | 45,8 | — | — |
| Q4, 129.024 tokens, 128K FP16 | 741,5 | 34,9 | 2.042 MiB | 3/3 |
| Q4, 259.072 tokens, 256K KV Q8 | — | 14,3 | 1.456 MiB | 3/3 (449,6 s la primera lectura) |

Con MTP: el **32K FP16 con tres propuestas** dio **82,3 t/s en frío y 98,5 t/s con el prefijo en caché** a 8.047 tokens, con 1.214 MiB libres. Cuatro propuestas dieron 85,3 / 91,2 t/s. El perfil **64K FP16 con MTP** recuperó 3/3 a 63.488 tokens y dio 54,9 t/s en frío con 898 MiB.

Los perfiles de Groot usan DRY con multiplicador 0,8 e historial de 256 tokens: sin DRY, las cuatro pasadas de continuación agotaron 360 tokens repitiendo la misma secuencia; con DRY terminaron y devolvieron enlaces. Aun así, una semilla de Q6 agotó el presupuesto durante el razonamiento en una repetición desde el último resultado de herramienta.

## Configuración recomendada

- **Sampling**: `temperature=1.0`, `top_p=0.95`, `top_k=20` en thinking; añadir DRY (`dry_multiplier=0.8`, `dry_allowed_length=2`, `dry_penalty_last_n=256`) para agentes.
- **Contexto**: 128K FP16 es el perfil equilibrado; 256K exige KV Q8 y deja ~1,4 GB, con generación de ~14 t/s.
- **MTP**: tres propuestas es el mejor equilibrio; cuatro no compensan el tiempo total.
- **Salida**: al menos 8K tokens en thinking para evitar cortes.

```bash
# Perfil de 128K equilibrado (histórico)
llama-server -m Groot-19B-A3B-261023-Q4_K_M.gguf \
  -ngl 99 -fa on -c 131072 -b 2048 -ub 512 --jinja \
  --temp 1.0 --top-p 0.95 --top-k 20 --port 8080
```

Sources:
- [GrootTeam/Groot-19B-A3B-261023 en Hugging Face](https://huggingface.co/GrootTeam/Groot-19B-A3B-261023)
- [GrootTeam/Groot-19B-A3B-261023-GGUF](https://huggingface.co/GrootTeam/Groot-19B-A3B-261023-GGUF)
- [Pruebas de Groot en ia-lab](https://github.com/developer-iperez/ia-lab/tree/main/results/agents/groot-20261203)
