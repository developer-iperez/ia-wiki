---
title: Qwen3.5-2B
description: "Modelo de la familia Qwen3.5 (Alibaba), publicado como Qwen/Qwen3.5-2B. Es multimodal, con 262K de contexto y 24 capas híbridas, pensado para uso local y CPU."
tags:
  - modelos
  - denso
  - multimodal
  - contexto-largo
  - probado
---

Modelo de la familia [Qwen3.5](https://qwen.ai/blog?id=qwen3.5) (Alibaba), publicado en [Qwen/Qwen3.5-2B](https://huggingface.co/Qwen/Qwen3.5-2B). Es el escalón de 2B de la familia: multimodal (texto, imagen y vídeo), 24 capas híbridas Gated DeltaNet + atención completa y 262.144 tokens de contexto nativo.

> [!abstract] De un vistazo
> **Parámetros:** ~2B (denso; 2,39B en el GGUF con embeddings) — 24 capas
> **Contexto:** 262.144 tokens (256K)
> **Modalidad:** texto + imagen + vídeo → texto
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU). Quedó como candidato/reserva tras pasar el servicio de calidad a MiniCPM5-2B (que a su vez fue reemplazado por Ling-3.0-tiny el 12-dic); en la batería de 27 casos hizo 14/27 y 3/3 tools, y en el tutor 7/12 (el único que acertó las dos preguntas de español).

## Highlights

- **Misma arquitectura híbrida que Qwen3.5-0.8B/4B**: 24 capas, 18 de atención lineal (Gated DeltaNet) y 6 de atención completa, hidden 2.048, GQA 8Q/2KV; un KV lineal barato para 256K.
- **Multimodal nativo**: texto, imagen y vídeo de entrada; salida solo texto.
- **262K de contexto** y modos thinking activables/desactivables con `enable_thinking`.
- **Buen conocimiento relativo en CPU**: 14/27 en la batería local, con 3/3 en herramientas y español 2/2, aunque 0/4 en razonamiento con el presupuesto de 128 tokens.
- **Ya no es la primera opción en `ia.local`**: MiniCPM5-2B lo supera en calidad a la misma velocidad de generación.

## Detalle técnico

| | |
|---|---|
| Capas | 24: 18 de atención lineal + 6 de atención completa; hidden 2.048; GQA 8Q/2KV |
| Contexto extendido | no aplica; nativo 262.144 tokens |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio (GGUF), MLX |

## Resumen esquemático de benchmarks

Valores del vendor (model card de Qwen3.5-2B) frente al Spark-X2.5-1.7B y Qwen3.5-0.8B usados en la wiki:

| Benchmark | Qwen3.5-2B | Spark-X2.5-1.7B | Qwen3.5-0.8B |
|---|---:|---:|---:|
| BFCL-V4 (function calling) | 43,6* | 46,9 | 25,53 |
| τ³-bench (agentes) | 4,1 | 20,1 | — |
| MCP-Atlas (agentes MCP) | 14,8 | 23,4 | — |
| SWE-Bench Verified (código) | 6,8 | 28,3 | — |
| SWE-Bench Multilingual (código) | 5,0 | 23,3 | — |
| AIME 2026 (matemáticas) | 30,8 | 69,4 | 1,04 |
| IFBench (seguir instrucciones) | 41,3* | 66,3 | — |
| AA-LCR (contexto largo) | 25,6* | 24,3 | — |
| GPQA (conocimiento) | 44,6 | 43,8 | — |

\* Cifras tomadas de la model card de Spark-X2.5-1.7B, no re-medidas. Lectura rápida: es un 2B competente en español y tareas cortas, pero flojo en razonamiento y agentes frente a Spark-X2.5-1.7B; en `ia.local` llano destaca más por el conocimiento del día a día que por el razonamiento.

### Artificial Analysis

- **AA Progress Index v1: 177,8** (consultado el 2026-12-19 en artificialanalysis.ai/models/qwen3-5-2b).
- **Histórico:** Intelligence Index v4.3.2 = 7 (estimado), citado por ia-lab.

### Pruebas locales en ia.local (CPU, 2026-12-11)

VM `ia.local` (3 vCPU Intel i3-8109U, 9,7 GiB RAM, sin GPU), `ik_llama.cpp` `5975424`, `Qwen3.5-2B-Q4_K_M.gguf`, 2 hilos, KV Q8, repack:

| Prueba | Resultado |
|---|---|
| llama-bench | pp512 **61,7** / pp2048 **61,1** t/s; tg128 **13,5 t/s** |
| Batería de 27 casos | **14/27 estrictos**, tools 3/3 |
| Desglose | español 2/2, legacy 7/12, código 1/4, razonamiento 0/4, formato 1/2 |
| Tutor de inglés (12 casos) | 7/12 |

Frente a MiniCPM5-2B (13,0 t/s): gana en español y prefill, pero MiniCPM5-2B lo supera en la batería (16/27 vs 14/27) y en el tutor (10/12 vs 7/12); por eso se cambió `llama-advanced` a MiniCPM5-2B el 11-dic.

## Configuración recomendada

- **Muestreo**: `temperature=0.7, top_p=0.8, presence_penalty=1.5` en modo directo; `temperature=0.3, top_p=0.9` en el tutor.
- **Thinking**: desactivar con `enable_thinking: false` para baja latencia; con 128 tokens de salida se corta en razonamiento.
- **Contexto**: 8192 para el servicio local de `ia.local`.

```bash
# Perfil de ia.local (ik_llama.cpp, CPU)
llama-server -m Qwen3.5-2B-Q4_K_M.gguf --port 8083 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift --reasoning off
```

Notas: la VM tenía 23 GB libres con los cuatro modelos; Qwen3.5-2B ocupa 1,2 GB. Si se prioriza el tutor o la calidad en CPU, usar MiniCPM5-2B.

Sources:
- [Qwen/Qwen3.5-2B en Hugging Face](https://huggingface.co/Qwen/Qwen3.5-2B)
- [Qwen3.5 en Artificial Analysis](https://artificialanalysis.ai/models/qwen3-5-2b)
- [Informe de los 4 modelos de ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-4models-20261211/INFORME.md)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
