---
title: Qwen2.5-0.5B-Instruct
description: "Modelo instructivo pequeño de la familia Qwen2.5 (Alibaba), publicado como Qwen/Qwen2.5-0.5B-Instruct. Denso de 0,5B, contexto 32K y licencia Apache 2.0."
tags:
  - modelos
  - denso
  - solo-texto
  - probado
---

Modelo instructivo de la serie [Qwen2.5](https://qwenlm.github.io/blog/qwen2.5/) (Alibaba), publicado en [Qwen/Qwen2.5-0.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct). Es un denso de ~0,5B orientado a chat, extracción y generación estructurada en dispositivos muy limitados.

> [!abstract] De un vistazo
> **Parámetros:** 0,49B totales (0,36B sin embeddings)
> **Contexto:** 32.768 tokens (nativo; 8K de generación)
> **Modalidad:** solo texto (29+ idiomas)
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU) para el tutor de inglés. Muy rápido y bueno en contexto medio (32,2 t/s a 4.350 tokens), pero 3/12 en calidad de tutor; no elegido. Un LoRA de tutor inglés no mejoró el base (4/12 frente a 5/12 con el mismo pipeline).

## Highlights

- **Rapidez en CPU**: 46,6 t/s de generación corta y 213,5 t/s de prefill en `ia.local`; mantiene 42,5 t/s a 2,2K y 32,2 a 4,35K, mucho mejor que Qwen3-0.6B al crecer el contexto.
- **Arquitectura Qwen2 clásica**: 24 capas, GQA 14Q/2KV, RoPE, SwiGLU y embeddings atados; corre en cualquier motor sin kernels nuevos.
- **Buena generación estructurada y JSON** para su tamaño (según la ficha), aunque falla explicaciones complejas y razonamiento.
- **LoRA de tutor inglés**: `AsrorAsr/qwen2.5-english-tutor-lora` fusionado y cuantizado a Q4_K_M fue speed-neutral pero no mejoró la calidad y filtraba chino en vocabulario.
- **0,5 GB** de pesos en Q4_K_M; cabe sobrado en cualquier CPU/GPU.

## Detalle técnico

| | |
|---|---|
| Capas | 24; hidden 896; GQA 14Q/2KV; RoPE; SwiGLU; RMSNorm; embeddings atados |
| Contexto extendido | no documentado; nativo 32.768 tokens (generación 8.192) |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio, MLX, ONNX |

## Resumen esquemático de benchmarks

Sin tabla de vendor detallada en la ficha; las mediciones locales de `ia.local` y la comparativa de tutor de inglés son:

| Benchmark | Qwen2.5-0.5B-Instruct | Qwen2.5-0.5B + LoRA tutor | Qwen3-0.6B | MiniCPM5-1B |
|---|---:|---:|---:|---:|
| Tutor de inglés (12 casos) | 3/12 | 4/12 (base mismo pipeline 5/12) | 3/12 | **8/12** |
| Generación corta (KV Q8) | **53,0 t/s** | 45,0 t/s | 40,9 t/s | — |
| Generación @2K | **42,5 t/s** | 37,6 t/s | 22,5 t/s | — |
| Generación @4,3K | **32,2 t/s** | 32,6 t/s | 13,7 t/s | — |

Lectura rápida: es el más rápido y el que mejor escala con el contexto de los tres pequeños de `ia.local`, pero falla justo lo que necesita un tutor (explicar make/do, corregir sin cambiar el sujeto, role-play). Para chat corto o drills funciona; para feedback real, usar MiniCPM5-1B/2B.

### Artificial Analysis

- **Sin entrada en Progress Index v1** en la consulta del 2026-12-19; tampoco aparecía con página en v4.3.2 en las notas de ia-lab.

### Pruebas locales en ia.local (CPU, 2026-12-11)

VM `ia.local` (3 vCPU Intel i3-8109U, 9,7 GiB, sin GPU), `ik_llama.cpp` `5975424`, `Qwen2.5-0.5B-Instruct-Q4_K_M.gguf` (469 MB), 2 hilos:

| Prueba | Resultado |
|---|---|
| llama-bench (KV f16, repack) | pp512 **213,5** / pp2048 **183,3** / pp4096 **150,3** t/s; tg128 **46,6 t/s** |
| Servidor KV Q8 (prompts 173/572/2.187/4.353) | 53,0 / 47,6 / 42,5 / 32,2 t/s de generación |
| TTFT a 2.187 y 4.353 tokens | 11,36 s y 25,77 s |
| Tutor de inglés | 3/12 estricto (grammar_2, grammar_4 y conversation_1) |

La comparación limpia con el LoRA usó el mismo pipeline de conversión/cuantización (base 5/12, LoRA 4/12); el GGUF oficial es más rápido que el generado propio (49,9/47,1/41,3/32,0). Freno: con prompt estructurado mejora el formato pero sigue cambiando el sujeto o inventando reglas.

## Configuración recomendada

- **Muestreo**: `temperature=0.3, top_p=0.9` para el tutor; `temperature=0.7, top_p=0.8` para chat general.
- **Contexto**: 4K es práctico en CPU; 8K/32K no se probaron con calidad.
- **Thinking**: no aplica (modelo sin bloque de razonamiento).

```bash
# Perfil de ia.local (ik_llama.cpp, CPU)
llama-server -m Qwen2.5-0.5B-Instruct-Q4_K_M.gguf --port 8080 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift
```

Notas: para tutor, MiniCPM5-1B logró 8/12 con el mismo criterio; para resúmenes en español, LFM3-1.7B o Qwen3.5-0.8B son mejores. No se conserva en `ia.local`.

Sources:
- [Qwen/Qwen2.5-0.5B-Instruct en Hugging Face](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct)
- [Informe de `my english` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-myenglish-20261211/INFORME.md)
- [Informe de los 4 modelos de ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-4models-20261211/INFORME.md)
