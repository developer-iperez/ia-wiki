---
title: Falcon3-1B-Instruct
description: "Modelo instructivo de la familia Falcon3 (TII), publicado como tiiuae/Falcon3-1B-Instruct. Denso de 1B con 8K de contexto y licencia Falcon LLM."
tags:
  - modelos
  - denso
  - solo-texto
  - descartado
---

Modelo instructivo de la familia [Falcon3](https://huggingface.co/tiiuae/Falcon3-1B-Instruct) (Technology Innovation Institute), publicado como [tiiuae/Falcon3-1B-Instruct](https://huggingface.co/tiiuae/Falcon3-1B-Instruct). Es un denso de ~1B con arquitectura tipo Llama, 8K de contexto y soporte de inglés, francés, español y portugués.

> [!abstract] De un vistazo
> **Parámetros:** ~1B (1,67B reportados por el GGUF Q4_K_M con vocabulario de 131K)
> **Contexto:** 8.192 tokens (8K)
> **Modalidad:** solo texto; EN, FR, ES, PT
> **Licencia:** Falcon LLM License (`license: other`)

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU) como candidato a `llama-fast`; **descartado**. Se queda en 1/27 estricto y 1/3 tools, pese a 20,2 t/s.

## Highlights

- **Arquitectura Llama estándar**: 18 bloques, GQA 8Q/4KV, head_dim 256, vocabulario 131K y RoPE de 1.000.042; corre en cualquier motor.
- **8K de contexto**: limitado frente a los 32K-128K de los otros 1B de la comparativa.
- **Multilingüe (EN/FR/ES/PT)** y entrenado con datos de STEM, código y function calling según la ficha.
- **Muy flojo en la práctica local**: 1/27 en la batería del repo y mal resumen; no sostiene las promesas de la ficha en CPU.
- **Licencia propia de TII** (Falcon LLM License), no Apache/MIT.

## Detalle técnico

| | |
|---|---|
| Capas | 18; hidden 2.048; GQA 8Q/4KV; head_dim 256; SwiGLU; RMSNorm |
| Contexto extendido | no aplica; 8K nativos |
| Frameworks de inferencia | Transformers, vLLM, llama.cpp / Ollama / LM Studio (GGUF), MLX |

## Resumen esquemático de benchmarks

La ficha no publica una tabla reproducible en la wiki; medición local de `ia.local` (2026-12-12) con `Falcon3-1B-Instruct-q4_k_m.gguf` en ik `5975424`, 2 hilos, KV Q8 y repack:

| Prueba | Resultado |
|---|---|
| llama-bench | pp512 **78,1** / pp2048 **72,6** t/s; tg128 **20,2 t/s** |
| Batería de 27 casos | **1/27 estricto** (1/27 contenido), tools 1/3 |
| Resumen en español | 17,9 t/s, 46,0 s; «no se sostiene» según la revisión manual |

Lectura rápida: no compite con los modelos de 1B de la wiki (Qwen3-0.6B hace 7/27 y Qwen3.5-0.8B 11/27 con más contexto y mejor prefill). Su único atractivo sería el soporte multilingüe declarado, no reproducido en las pruebas locales.

### Artificial Analysis

- **Sin entrada en Progress Index v1** en la consulta del 2026-12-19; no figura en las tablas de AA citadas por ia-lab.

## Configuración recomendada

- **Sampling**: según la ficha, `temperature=0.6, top_p=0.9` para instruct (no se afinó en local).
- **Contexto**: 8K nativos; mantener ≤4K en CPU.
- **Uso**: descartado para `llama-fast`, tutor o resumen.

```bash
# Perfil de ia.local (ik_llama.cpp, CPU)
llama-server -m Falcon3-1B-Instruct-q4_k_m.gguf --port 8080 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift --reasoning off
```

Notas: no se conserva en `ia.local`.

Sources:
- [tiiuae/Falcon3-1B-Instruct en Hugging Face](https://huggingface.co/tiiuae/Falcon3-1B-Instruct)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
