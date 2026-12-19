---
title: Gemma-3-1B
description: "Modelo de texto de la familia Gemma 3 (Google DeepMind, marzo 2025), publicado como google/gemma-3-1b-it. Denso de 1B, 32K de contexto y licencia Gemma."
tags:
  - modelos
  - denso
  - solo-texto
  - probado
---

Modelo de texto de la familia [Gemma 3](https://huggingface.co/collections/google/gemma-3) (Google DeepMind), publicado como [google/gemma-3-1b-it](https://huggingface.co/google/gemma-3-1b-it). Es la variante de 1B de Gemma 3, solo texto (a diferencia de los modelos multimodales de 4B+ de la familia), con 32K de contexto.

> [!abstract] De un vistazo
> **Parámetros:** ~1B (denso, BF16)
> **Contexto:** 32.768 tokens (32K)
> **Modalidad:** solo texto, 140+ idiomas
> **Licencia:** Gemma Terms of Use (`license: gemma`)

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU) como candidato a `llama-fast`; no elegido. Hizo 10/27 estrictos y 22,7 t/s, con 0/3 en tools y un resumen correcto pero sin números.

## Highlights

- **Denso y estándar**: arquitectura Gemma 3 de texto con 26 capas y GQA; carga en Transformers, vLLM, llama.cpp, Ollama y LM Studio sin kernels especiales.
- **Rápido para su tamaño en CPU**: 118,5 t/s de prefill y 22,8 t/s de generación en `ia.local`; buen equilibrio si se necesita algo más de calidad que Falcon3.
- **10/27 estrictos** en la batería del repo: por debajo de Qwen3.5-0.8B (11/27) pero por encima de Qwen3-0.6B (7/27).
- **0/3 en herramientas**: la plantilla de Gemma 3 1B no ofreció tool calling en las sondas; no sirve para agentes.
- **Licencia Gemma** (requiere aceptar términos en Hugging Face).

## Detalle técnico

| | |
|---|---|
| Capas | 26; arquitectura `Gemma3ForCausalLM` (texto) |
| Contexto extendido | no documentado; 32K nativos |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio (GGUF), MLX |

## Resumen esquemático de benchmarks

Sin tabla de vendor en la wiki; medición local de `ia.local` (2026-12-12) con `Gemma3-1B-it-Q4_K_M.gguf`, ik `5975424`, 2 hilos, KV Q8 y repack:

| Prueba | Resultado |
|---|---|
| llama-bench | pp512 **118,5** / pp2048 **112,7** t/s; tg128 **22,8 t/s** |
| Batería de 27 casos | **10/27 estrictos** (12/27 contenido), tools **0/3** |
| Resumen en español | 22,7 t/s, 16,5 s; correcto a alto nivel pero omite casi todos los números |

Lectura rápida: buen pequeño generalista sin tools; en calidad y velocidad queda cerca de Qwen3.5-0.8B, pero pierde en tools y el resumen es menos fiel. Para `my english` no se llegó a probar en la batería específica de tutor (la nota de `myenglish` lo sugería como siguiente paso); en el resto de tareas no se eligió.

### Artificial Analysis

- **Sin entrada en Progress Index v1** en la consulta del 2026-12-19; no figura en las tablas de AA citadas por ia-lab.

## Configuración recomendada

- **Sampling**: `temperature=1.0, top_p=0.95, top_k=64` (estándar Gemma).
- **Contexto**: 32K nativos; en `ia.local` se usó 8192.
- **Uso**: chat simple, resumen o clasificación si no se necesitan tools; para tools, Qwen3.5-0.8B o Ling-3.0-tiny.

```bash
# Perfil de ia.local (ik_llama.cpp, CPU)
llama-server -m Gemma3-1B-it-Q4_K_M.gguf --port 8080 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift
```

Notas: licencia Gemma (acceso gated en HF). No se conserva en `ia.local`.

Sources:
- [google/gemma-3-1b-it en Hugging Face](https://huggingface.co/google/gemma-3-1b-it)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
