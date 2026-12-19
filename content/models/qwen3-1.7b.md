---
title: Qwen3-1.7B
description: "Modelo de la familia Qwen3 (Alibaba), publicado como Qwen/Qwen3-1.7B. Denso de 1,7B con thinking conmutable, tool calling y licencia Apache 2.0."
tags:
  - modelos
  - denso
  - solo-texto
  - descartado
---

Modelo de la serie [Qwen3](https://qwen.ai/blog?id=qwen3) (Alibaba), publicado en [Qwen/Qwen3-1.7B](https://huggingface.co/Qwen/Qwen3-1.7B). Denso de ~1,7B con modos thinking/no-thinking, tool calling y 32K de contexto nativo (hasta 131K con YaRN).

> [!abstract] De un vistazo
> **Parámetros:** ~1,7B (2,03B reportados por el GGUF Q4_K_M con embeddings)
> **Contexto:** 32.768 tokens nativos (40.960 en config; 131K con YaRN)
> **Modalidad:** solo texto (más de 100 idiomas)
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU) como candidato a `llama-fast`; descartado. Rinde 16,2 t/s con 9/27 estrictos y 3/3 tools, por debajo de Qwen3.5-0.8B en velocidad y calidad para ese uso.

## Highlights

- **Misma arquitectura Qwen3 que 0.6B**: 28 capas, hidden 2.048, GQA 16Q/8KV, embeddings atados y thinking conmutable.
- **Tool calling correcto en local**: 3/3 en las sondas de `ia.local`, a diferencia de Qwen3-0.6B (1/3).
- **Calidad intermedia**: 9/27 estrictos en la batería del repo, por encima de Qwen3-0.6B (7/27) pero por debajo de Qwen3.5-0.8B (11/27).
- **Resumen en español**: 14,0 t/s y 38,7 s (sin veredicto manual detallado en el informe).
- **Denso y estándar**: carga en Transformers, vLLM, SGLang, llama.cpp, Ollama y MLX sin kernels específicos.

## Detalle técnico

| | |
|---|---|
| Capas | 28; hidden 2.048; GQA 16Q/8KV; RoPE; SwiGLU; embeddings atados |
| Contexto extendido | 131.072 tokens vía YaRN (nativo 32.768) |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio, MLX |

## Resumen esquemático de benchmarks

No hay tabla de vendor detallada; la evaluación local de `ia.local` (2026-12-12) con `Qwen3-1.7B-Q4_K_M.gguf`:

| Prueba | Resultado |
|---|---|
| llama-bench | pp512 **61,7** / pp2048 **56,2** t/s; tg128 **16,2 t/s** |
| Batería de 27 casos | **9/27 estrictos** (10/27 contenido), tools **3/3** |
| Resumen en español | 14,0 t/s, 38,7 s; sin veredicto manual detallado en el informe |
| Contexto en KV Q8 | 8.192 configurado; la ficha soporta 131K con YaRN |

Lectura rápida: es un 1.7B Qwen3 sólido en español y herramientas para su tamaño, pero no tiene ventaja frente a Qwen3.5-0.8B (más rápido y multimodal) ni frente a Ling-3.0-tiny o MiniCPM5-1B en calidad/velocidad. En `ia.local` fue descartado para el servicio rápido.

### Artificial Analysis

- **Sin entrada en Progress Index v1** en la consulta del 2026-12-19; tampoco aparecía con página en v4.3.2 en las notas de ia-lab.

## Configuración recomendada

- **Modo rápido**: `enable_thinking=false`, `temperature=0.7, top_p=0.8, presence_penalty=1.5`.
- **Thinking**: activable con `enable_thinking=true`; con presupuesto de 128-256 tokens se corta y rinde peor en tareas cortas.
- **Uso**: alternativa de 1,7B si se necesita tool calling en CPU; no es la primera opción.

```bash
# Perfil de ia.local (ik_llama.cpp, CPU)
llama-server -m Qwen3-1.7B-Q4_K_M.gguf --port 8080 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift --reasoning off
```

Notas: no se conserva en `ia.local`. Para calidad con tools en CPU, Ling-3.0-tiny o MiniCPM5-2B; para velocidad, Qwen3.5-0.8B.

Sources:
- [Qwen/Qwen3-1.7B en Hugging Face](https://huggingface.co/Qwen/Qwen3-1.7B)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
