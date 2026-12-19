---
title: LFM2.5-1.2B
description: "Modelo de la familia LFM2.5 (Liquid AI), publicado como LiquidAI/LFM2.5-1.2B-Instruct. Híbrido de 1,2B pensado para edge, con 128K de contexto nativo."
tags:
  - modelos
  - hibrido
  - solo-texto
  - probado
---

Modelo de la familia [LFM2.5](https://huggingface.co/LiquidAI/LFM2.5-1.2B-Instruct) (Liquid AI), publicado como [LiquidAI/LFM2.5-1.2B-Instruct](https://huggingface.co/LiquidAI/LFM2.5-1.2B-Instruct) (con variantes Base, Instruct, Thinking y JP). Es un híbrido de convolución + atención pensado para despliegue on-device en CPU, móvil y hardware modesto.

> [!abstract] De un vistazo
> **Parámetros:** ~1,2B (1,30B reportados por el GGUF Q4_K_M con embeddings)
> **Contexto:** 128.000 tokens (config; 128K)
> **Modalidad:** solo texto, 8 idiomas (incluye español)
> **Licencia:** LFM Open License 1.0 (`license: other`, ver `LICENSE`)

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU) como candidato a `llama-fast`; no elegido. Queda por detrás de Qwen3.5-0.8B en velocidad y calidad (25,0 vs 30,9 t/s y 7/27 vs 11/27).

## Highlights

- **Arquitectura híbrida LFM2**: 16 capas con 10 bloques de convolución corta y 6 de atención GQA (32Q/8KV); barata en KV y rápida en CPU.
- **128K de contexto** contribuye a documentos largos; el config declara 128.000 posiciones.
- **Muy rápido en CPU**: 88,2 t/s de prefill y 25 t/s de generación en `ia.local` con Q4_K_M (0,84 GB).
- **Resumen en español**: correcto pero genérico, 24,2 t/s y 24,7 s; no da puertos, retención ni límites.
- **Pensado para edge**: disponible en GGUF, MLX y ONNX; también variante Thinking.

## Detalle técnico

| | |
|---|---|
| Capas | 16: 10 de convolución + 6 de atención GQA; hidden 2.048 |
| Contexto extendido | no aplica; 128K en config |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio, MLX, ONNX |

## Resumen esquemático de benchmarks

Valores comparativos del vendor (de la ficha de MiniCPM5-1B) y mediciones locales de `ia.local` (2026-12-11/12):

| Benchmark | LFM2.5-1.2B | Qwen3-0.6B | Qwen3.5-0.8B | MiniCPM5-1B |
|---|---:|---:|---:|---:|
| MMLU-Pro (vendor) | 47,98 | 35,63 | 42,74 | 48,85 |
| AIME-2025 (vendor) | 31,88 | 16,25 | 1,04 | 40,42 |
| LiveCodeBench v6 (vendor) | 21,33 | 16,00 | 5,33 | 33,52 |
| IFEval (vendor) | **84,84** | 59,89 | 59,89 | 80,41 |
| BFCLv4 (vendor) | 10,60 | 25,43 | 25,53 | 25,15 |
| τ²-Bench Telecom (vendor) | 19,60 | 21,10 | 47,70 | 79,53 |
| ia.local: pp512 / pp2048 / tg128 | 88,2 / 86,8 / 25,0 t/s | 163,7 / 133,8 / 43,3 | 149,0 / 138,2 / 30,9 | 122,5 / 104,9 / 34,1 |
| ia.local: batería / tools | 7/27 · 2/3 | 7/27 · 1/3 | 11/27 · 2/3 | 5/27 · 1/3 |

Lectura rápida: el vendor lo presenta como un 1.2B fuerte en instrucciones, pero en el uso real de `ia.local` se queda en 7/27 y sin razonamiento; Qwen3.5-0.8B lo supera en velocidad y calidad. Sirve como alternativa si se requiere 128K en un modelo híbrido muy pequeño.

### Artificial Analysis

- **Sin entrada en Progress Index v1** en la consulta del 2026-12-19; no figuraba en las tablas de AA citadas por ia-lab.

## Configuración recomendada

- **Muestreo**: `temperature=0.7, top_p=0.8, presence_penalty=1.5` en modo instruct; `temperature=0.3, top_p=0.9` para tutor.
- **Modo**: el instruct no piensa por defecto; la variante Thinking añade bloque de razonamiento.
- **Contexto**: 8192 en `ia.local`; soporta 128K en config.

```bash
# Perfil de ia.local (ik_llama.cpp, CPU)
llama-server -m LFM2.5-1.2B-Instruct-Q4_K_M.gguf --port 8080 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift --reasoning off
```

Notas: 0,84 GB en Q4_K_M; en `ia.local` no quedó entre los modelos conservados. Con 128K de contexto es más interesante que Qwen3-0.6B para documentos, pero para el servicio rápido Qwen3.5-0.8B lo supera en todo salvo el contexto nativo.

Sources:
- [LiquidAI/LFM2.5-1.2B-Instruct en Hugging Face](https://huggingface.co/LiquidAI/LFM2.5-1.2B-Instruct)
- [Blog de LFM2.5-1.2B Thinking](https://www.liquid.ai/blog/lfm2-5-1-2b-thinking-on-device-reasoning-under-1gb)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
