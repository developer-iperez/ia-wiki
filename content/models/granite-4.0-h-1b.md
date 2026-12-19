---
title: Granite-4.0-H-1B
description: "Modelo instructivo de IBM de la familia Granite 4.0 Nano, publicado como ibm-granite/granite-4.0-h-1b. Híbrido Mamba-2 + atención con 128K de contexto y licencia Apache 2.0."
tags:
  - modelos
  - hibrido
  - solo-texto
  - descartado
---

Modelo instructivo de [IBM Granite](https://huggingface.co/ibm-granite/granite-4.0-h-1b), publicado como [ibm-granite/granite-4.0-h-1b](https://huggingface.co/ibm-granite/granite-4.0-h-1b) (base `granite-4.0-h-1b-base`). Es un híbrido Mamba-2 + atención de la familia Nano, orientado a despliegue on-device: resumen, clasificación, extracción, RAG, código y function calling.

> [!abstract] De un vistazo
> **Parámetros:** ~1B (1,46B reportados por el GGUF Q4_K_M con embeddings)
> **Contexto:** 131.072 tokens (128K en config)
> **Modalidad:** solo texto; 12 idiomas (incluye español)
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU) con llama.cpp nativo; **descartado**. Hace 9/27 estrictos y 3/3 tools, pero a solo 14,5-15,4 t/s y muy escueto en el resumen; Qwen3.5-0.8B lo supera en velocidad y calidad.

## Highlights

- **Arquitectura híbrida Mamba-2 + atención**: 40 capas, 36 de Mamba y 4 de atención, hidden 1.536; GQA 12Q/4KV.
- **128K de contexto** en config; bueno para RAG y documentos largos en teoría.
- **Function calling y 12 idiomas** (español incluido) según IBM.
- **Requiere llama.cpp nativo**: `granitehybrid` no está en ik_llama.cpp; se probó con llama.cpp `441c2309d`.
- **Lento en CPU**: 50,7 t/s de prefill y 15,4 t/s de generación, menos que LFM3-1.7B o Qwen3.5-0.8B.

## Detalle técnico

| | |
|---|---|
| Capas | 40: 36 de Mamba + 4 de atención; hidden 1.536; GQA 12Q/4KV |
| Contexto extendido | no aplica; 131.072 tokens en config |
| Frameworks de inferencia | Transformers, vLLM, llama.cpp (arquitectura `granitehybrid`), Ollama / LM Studio |

## Resumen esquemático de benchmarks

Sin tabla de vendor en la wiki; medición local de `ia.local` (2026-12-12) con llama.cpp nativo `441c2309d`, `granite-4.0-h-1b-Q4_K_M.gguf` (0,90 GB), 2 hilos, KV Q8 y repack:

| Prueba | Resultado |
|---|---|
| llama-bench | pp512 **50,7** / pp2048 **46,7** t/s; tg128 **15,4 t/s** |
| Batería de 27 casos | **9/27 estrictos** (10/27 contenido), tools **3/3** |
| Resumen en español | 14,5 t/s, 24,7 s; correcto pero muy escueto (2 frases, sin números) |

Lectura rápida: es un 1B híbrido competente en tools y español para su tamaño, pero el coste de velocidad y la concisión excesiva lo dejan por detrás de Qwen3.5-0.8B y LFM3-1.7B en el uso local del resumidor. Interesante si se busca contexto 128K con motor nativo, no como `llama-fast`.

### Artificial Analysis

- **Sin entrada en Progress Index v1** en la consulta del 2026-12-19; no figura en las tablas de AA citadas por ia-lab.

## Configuración recomendada

- **Muestreo**: según IBM, `temperature=0.7, top_p=0.9` en modo instruct.
- **Motor**: llama.cpp nativo con `granitehybrid`; en ik no carga.
- **Contexto**: 8K en `ia.local`; 128K en config.

```bash
# Perfil de ia.local (llama.cpp nativo, CPU)
llama-server -m granite-4.0-h-1b-Q4_K_M.gguf --port 8080 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift --reasoning off
```

Notas: no se conserva en `ia.local`.

Sources:
- [ibm-granite/granite-4.0-h-1b en Hugging Face](https://huggingface.co/ibm-granite/granite-4.0-h-1b)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
