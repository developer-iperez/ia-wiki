---
title: Qwen3.5-0.8B
description: "Modelo pequeño de la familia Qwen3.5 (Alibaba), publicado como Qwen/Qwen3.5-0.8B. Es multimodal (texto, imagen y vídeo), con 262K de contexto y 24 capas híbridas."
tags:
  - modelos
  - denso
  - multimodal
  - contexto-largo
  - probado
---

Modelo de la familia [Qwen3.5](https://qwen.ai/blog?id=qwen3.5) (Alibaba), publicado en [Qwen/Qwen3.5-0.8B](https://huggingface.co/Qwen/Qwen3.5-0.8B). Es el miembro más pequeño de la familia con atención híbrida (Gated DeltaNet + atención completa), multimodal de texto/imagen/vídeo y 262.144 tokens de contexto nativo.

> [!abstract] De un vistazo
> **Parámetros:** ~0,8B (denso; 1,0B en el GGUF con embeddings) — 24 capas
> **Contexto:** 262.144 tokens (256K)
> **Modalidad:** texto + imagen + vídeo → texto
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU) y **elegido como modelo de `llama-fast`** por velocidad/calidad (30,9 t/s en bench, 11/27 estrictos y 29,3 t/s en el resumen). No sustituye a los modelos del portátil principal.

## Highlights

- **Arquitectura híbrida Qwen3.5**: 24 capas con 18 de atención lineal (Gated DeltaNet) y 6 de atención completa (3:1), GQA 8Q/2KV y embeddings atados; misma familia que [[models/qwen3.5-4b|Qwen3.5-4B]] y [[models/qwen3.5-9b|Qwen3.5-9B]].
- **Multimodal nativo**: entrada de texto, imagen y vídeo; salida solo texto. Los pesos de visión se usan con el proyector multimodal.
- **262K de contexto** nativo con un KV lineal barato.
- **Modos de pensamiento**: `enable_thinking` en la plantilla; en `ia.local` se sirvió con thinking desactivado para baja latencia.
- **Excelente frontera velocidad/calidad en CPU**: supera a LFM3-1.7B en velocidad (30,9 vs 17,7 t/s) con calidad casi igual, por ~0,5 GB de pesos.

## Detalle técnico

| | |
|---|---|
| Capas | 24: 18 de atención lineal + 6 de atención completa; hidden 1.024; GQA 8Q/2KV |
| Contexto extendido | no aplica; nativo 262.144 tokens |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio (GGUF), MLX |

## Resumen esquemático de benchmarks

Valores del vendor comparados con modelos de su tamaño (los de MiniCPM5-1B y LFM2.5-1.2B proceden de las fichas de esos modelos en la wiki):

| Benchmark | Qwen3.5-0.8B | Qwen3-0.6B | LFM2.5-1.2B | MiniCPM5-1B |
|---|---:|---:|---:|---:|
| MMLU-Pro (conocimiento) | 42,74 | 35,63 | 47,98 | 48,85 |
| AIME-2025 @Avg16 (mates) | 1,04 | 16,25 | 31,88 | 40,42 |
| LiveCodeBench v6 @Avg3 (código) | 5,33 | 16,00 | 21,33 | 33,52 |
| IFEval (instrucciones) | 59,89 | 59,89 | 84,84 | 80,41 |
| BFCLv4 (tool-use) | 25,53 | 25,43 | 10,60 | 25,15 |
| τ²-Bench Telecom (agentic) | 47,70 | 21,10 | 19,60 | 79,53 |

Lectura rápida: en los benchmarks del vendor queda lejos de MiniCPM5-1B en razonamiento y código, pero en el uso real de `ia.local` (tareas cortas, español, resúmenes) se comporta mejor de lo que sugiere el índice AA (6 en v4.3.2). Es una opción práctica para un servicio rápido en CPU donde importan latencia y algo de fidelidad.

### Artificial Analysis

- **AA Progress Index v1: 131,3** (consultado el 2026-12-19 en artificialanalysis.ai/models/qwen3-5-0-8b).
- **Histórico:** Intelligence Index v4.3.2 = 6, el valor que cita ia-lab.

### Pruebas locales en ia.local (CPU, 2026-12-11/12)

VM Debian de 3 vCPU Intel i3-8109U (AVX2/FMA/F16C), 9,7 GiB RAM, sin GPU; `ik_llama.cpp` `5975424` con `Qwen3.5-0.8B-Q4_K_M.gguf`, 2 hilos, KV `q8_0`, repack y `-c 8192`.

| Prueba | Resultado |
|---|---|
| llama-bench | pp512 **149,0** / pp2048 **138,2** t/s; tg128 **30,9 t/s** |
| Batería de 27 casos | **11/27 estrictos** (12/27 contenido), tools 2/3 |
| Resumen en español (620 tokens) | **29,3 t/s**, 18,2 s; muy bueno y conciso, un error menor (confunde 55 GB de disco con 23 GB libres) |
| Servicio desplegado | `llama-fast` en `:8082`, ~705 MB de RAM, contexto 8192; 32,6 t/s reales |

Frente a LFM3-1.7B: +75 % de generación (30,9 vs 17,7 t/s) y +133 % de prefill (138 vs 59 t/s a 2K), con prácticamente la misma calidad en la batería (11/27 vs 12/27) y un resumen correcto en 18 s frente a 54 s.

## Configuración recomendada

- **Muestreo**: `temperature=0.7, top_p=0.8, presence_penalty=1.5` para modo directo (plantilla oficial de Qwen3.5); en `ia.local` se usó `temp 0.7, top_p 0.8` para tareas generales y el servicio sin thinking.
- **Thinking**: desactivado con `enable_thinking: false` en el chat template (así se sirvió en `llama-fast`).
- **Contexto**: 8192 es suficiente para el servicio rápido de `ia.local`; el modelo soporta 262K.

```bash
# Servicio de ia.local (ik_llama.cpp, CPU)
llama-server -m Qwen3.5-0.8B-Q4_K_M.gguf -a llama-fast --port 8082 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift --reasoning off
```

Notas: en `ia.local` la actualización de ik a `528fc2a` rindió peor que `5975424` (145,3/28,5 vs 149,0/31,2), así que se mantuvo la build `5975424`. No se probó en la batería específica de tutor de inglés; para ese uso, MiniCPM5-2B o MiniCPM5-1B siguen siendo la referencia.

Sources:
- [Qwen/Qwen3.5-0.8B en Hugging Face](https://huggingface.co/Qwen/Qwen3.5-0.8B)
- [Qwen3.5 en Artificial Analysis](https://artificialanalysis.ai/models/qwen3-5-0-8b)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
- [Informe de los 4 modelos de ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-4models-20261211/INFORME.md)
