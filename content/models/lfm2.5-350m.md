---
title: LFM2.5-350M
description: "Modelo ultraligero de la familia LFM2.5 (Liquid AI), publicado como LiquidAI/LFM2.5-350M. Híbrido de ~350M para edge, con 128K de contexto en config."
tags:
  - modelos
  - hibrido
  - solo-texto
  - descartado
---

Modelo ultraligero de la familia [LFM2.5](https://huggingface.co/LiquidAI/LFM2.5-350M) (Liquid AI), publicado como [LiquidAI/LFM2.5-350M](https://huggingface.co/LiquidAI/LFM2.5-350M). Híbrido de convolución + atención de ~350M pensado para dispositivos con recursos mínimos.

> [!abstract] De un vistazo
> **Parámetros:** ~350M (421,6M reportados por el GGUF Q8_0 con embeddings)
> **Contexto:** 128.000 tokens (config)
> **Modalidad:** solo texto, 9 idiomas (incluye español)
> **Licencia:** LFM Open License 1.0 (`license: other`)

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU) como candidato a `llama-fast`; **descartado**. Es el más rápido (53,7 t/s), pero alucina en el resumen (inventa intentos fallidos y una temperatura de 45 °C) y baja a 5/27 en la batería.

## Highlights

- **El más rápido de la comparativa**: 294,9 t/s de prefill (pp512) y 53,7 t/s de generación en CPU; 51,6 t/s en el resumen de 620 tokens (8,6 s).
- **Arquitectura LFM2 híbrida**: 16 capas (10 de convolución + 6 de atención GQA 16Q/8KV), 421M de parámetros; 0,45 GB en Q8_0.
- **128K de contexto en config**, aunque no se verificó su uso práctico.
- **Tool calling**: 3/3 en las sondas cortas pese a su tamaño.
- **No recomendado**: alucinación y baja calidad en tareas reales; solo serviría para pruebas de laboratorio o tareas triviales de latencia extrema.

## Detalle técnico

| | |
|---|---|
| Capas | 16: 10 de convolución + 6 de atención GQA; hidden 1.024 |
| Contexto extendido | no aplica; 128K en config |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio, MLX, ONNX |

## Resumen esquemático de benchmarks

Sin tabla de vendor en la wiki; mediciones locales de `ia.local` (2026-12-11/12) y comparación con los otros pequeños:

| Prueba | LFM2.5-350M (Q8_0) | Qwen3.5-0.8B | Qwen3-0.6B |
|---|---:|---:|---:|
| llama-bench pp512 / pp2048 / tg128 | **294,9 / 285,7 / 53,7 t/s** | 149,0 / 138,2 / 30,9 | 163,7 / 133,8 / 43,3 |
| Batería de 27 casos | 5/27 | 11/27 | 7/27 |
| Tools | 3/3 | 2/3 | 1/3 |
| Resumen en español | **alucina** (8,6 s, 51,6 t/s) | muy bueno, 1 error menor (18,2 s) | correcto pero se corta (26,4 s) |

Lectura rápida: la velocidad es real, pero el contenido no se sostiene. En `ia.local` se descartó junto con Falcon-H1 y Falcon3; para velocidad con calidad aceptable, Qwen3.5-0.8B o LFM2.5-1.2B son la opción.

### Artificial Analysis

- **Sin entrada en Progress Index v1** en la consulta del 2026-12-19; no figura en las tablas de AA citadas por ia-lab.

## Configuración recomendada

- **Sampling**: `temperature=0.7, top_p=0.8, presence_penalty=1.5` (modo rapid).
- **Uso**: no recomendado para resúmenes ni contenido factual; solo tareas triviales controladas.
- **Contexto**: 8192 en `ia.local`.

```bash
# Perfil de ia.local (ik_llama.cpp, CPU)
llama-server -m LFM2.5-350M-Q8_0.gguf --port 8080 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift --reasoning off
```

Notas: no se conserva en `ia.local`.

Sources:
- [LiquidAI/LFM2.5-350M en Hugging Face](https://huggingface.co/LiquidAI/LFM2.5-350M)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
