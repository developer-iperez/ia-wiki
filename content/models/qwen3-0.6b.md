---
title: Qwen3-0.6B
description: "Modelo pequeño de la familia Qwen3 (Alibaba), publicado como Qwen/Qwen3-0.6B. Denso de 0,6B con thinking conmutable, tool calling y licencia Apache 2.0."
tags:
  - modelos
  - denso
  - solo-texto
  - probado
---

Modelo de la serie [Qwen3](https://qwen.ai/blog?id=qwen3) (Alibaba), publicado en [Qwen/Qwen3-0.6B](https://huggingface.co/Qwen/Qwen3-0.6B). Es un denso de ~0,6B con modos thinking/no-thinking en el mismo checkpoint, orientado a respuestas rápidas y contexto corto en CPU o GPU modesta.

> [!abstract] De un vistazo
> **Parámetros:** 0,6B (751M reportados por el GGUF Q4_K_M con embeddings)
> **Contexto:** 32.768 tokens nativos (40.960 en config; 131K con YaRN)
> **Modalidad:** solo texto (más de 100 idiomas)
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU). Es muy rápido (43,3 t/s) pero flojo en calidad (7/27 y tools 1/3); se descartó para `llama-fast` en favor de Qwen3.5-0.8B y para tutor en favor de MiniCPM5-1B/2B.

## Highlights

- **Muy rápido en CPU**: 43,3 t/s de generación y 163,7 t/s de prefill en `ia.local`, solo superado en generación por LFM2.5-350M (que alucina) y en prefill por Qwen3.5-0.8B.
- **Thinking conmutable**: `enable_thinking` en la plantilla; en `ia.local` se sirvió sin thinking para minimizar latencia.
- **Tool calling**: soporta tool calls vía plantilla, pero en la práctica acertó 1/3 sondas y en contexto largo la generación se hunde (22,5 t/s a 2.191 tokens y 13,7 a 4.357 frente a 42,5/32,2 de Qwen2.5-0.5B).
- **28 capas, GQA 16Q/8KV**, vocabulario 151.936 y embeddings atados.
- **Licencia Apache 2.0** y formatos GGUF/MLX/Ollama/LM Studio.

## Detalle técnico

| | |
|---|---|
| Capas | 28; hidden 1.024; GQA 16Q/8KV; RoPE; SwiGLU; embeddings atados |
| Contexto extendido | 131.072 tokens vía YaRN (nativo 32.768; 40.960 en config) |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio, MLX |

## Resumen esquemático de benchmarks

La ficha de Qwen3-0.6B no publica tabla detallada de vendor en la wiki; se usan las mediciones locales de `ia.local` y los valores comparativos de MiniCPM5-1B/LFM2.5-1.2B:

| Benchmark | Qwen3-0.6B | Qwen3.5-0.8B | LFM2.5-1.2B |
|---|---:|---:|---:|
| MMLU-Pro (vendor) | 35,63 | 42,74 | 47,98 |
| AIME-2025 (vendor) | 16,25 | 1,04 | 31,88 |
| LiveCodeBench v6 (vendor) | 16,00 | 5,33 | 21,33 |
| IFEval (vendor) | 59,89 | 59,89 | 84,84 |
| BFCLv4 (vendor) | 25,43 | 25,53 | 10,60 |
| τ²-Bench Telecom (vendor) | 21,10 | 47,70 | 19,60 |

### Artificial Analysis

- **Sin entrada en Progress Index v1** para este modelo en la consulta del 2026-12-19; tampoco tenía página en v4.3.2 según las notas de ia-lab.

### Pruebas locales en ia.local (CPU, 2026-12-11/12)

VM `ia.local` (3 vCPU Intel i3-8109U, 9,7 GiB, sin GPU), `ik_llama.cpp` `5975424`, `Qwen3-0.6B-Q4_K_M.gguf` (379 MB), 2 hilos, KV Q8, repack:

| Prueba | Resultado |
|---|---|
| llama-bench | pp512 **163,7** / pp2048 **133,8** t/s; tg128 **43,3 t/s** |
| Batería de 27 casos | **7/27 estrictos** (9/27 contenido), tools 1/3 |
| Tutor de inglés (12 casos) | 3/12 (con MiniCPM5-1B 8/12) |
| Resumen en español | 30,0 t/s, 26,4 s; detallado y correcto pero se corta a 620 tokens (`finish=length`) |
| Servidor real KV Q8 | 40,9 / 35,4 / 22,5 / 13,7 t/s de generación a 177 / 576 / 2.191 / 4.357 tokens de prompt |

Lectura rápida: es un modelo de latencia ultrabaja para tareas triviales (clasificar, extraer una palabra, chat corto), no para contexto largo ni razonamiento. Qwen3.5-0.8B gana en calidad y prefill con un coste similar.

## Configuración recomendada

- **Modo rápido**: `enable_thinking=false`, `temperature=0.7, top_p=0.8, presence_penalty=1.5` (estilo Qwen3.5/Qwen3 instruct).
- **Thinking**: activable con `enable_thinking=true`; añade cientos de tokens y va contra la latencia deseada en CPU.
- **Contexto**: mantener ≤4K en `ia.local`; a partir de 2K la generación cae a la mitad.

```bash
# Perfil de ia.local (ik_llama.cpp, CPU)
llama-server -m Qwen3-0.6B-Q4_K_M.gguf --port 8080 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift --reasoning off
```

Notas: un LoRA de tutor inglés sobre Qwen2.5-0.5B no mejoró el base; para Qwen3-0.6B no se probó ninguno. En `ia.local` no quedó entre los cuatro modelos conservados tras la limpieza del 11-dic.

Sources:
- [Qwen/Qwen3-0.6B en Hugging Face](https://huggingface.co/Qwen/Qwen3-0.6B)
- [Informe de `my english` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-myenglish-20261211/INFORME.md)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
