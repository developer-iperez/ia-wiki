---
title: MiniCPM5-2B
description: "Modelo de la familia MiniCPM5 (OpenBMB), publicado en Hugging Face como openbmb/MiniCPM5-2B. Es el segundo modelo de la serie tras el MiniCPM5-1B, un denso…"
tags:
  - modelos
  - denso
  - solo-texto
  - probado
---

Modelo de la familia [MiniCPM5](https://huggingface.co/collections/openbmb/minicpm5) (OpenBMB), publicado en Hugging Face como [openbmb/MiniCPM5-2B](https://huggingface.co/openbmb/MiniCPM5-2B). Es el segundo modelo de la serie tras el MiniCPM5-1B, un denso de ~2.5B pensado para asistente local, agentes de código y tool-use en dispositivos o GPU modesta.


> [!abstract] De un vistazo
> **Parámetros:** ~2.52B denso (1.98B sin embeddings)
> **Contexto:** 131.072 tokens (128K)
> **Modalidad:** solo texto (`text-generation`), EN + ZH
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-12):** probado; no instalado en el portátil principal. El inventario conserva MiniCPM5-1B por velocidad; el 2B sigue siendo el equilibrio con thinking. En `ia.local` fue el modelo de calidad de `llama-advanced` del 11 al 12-dic (16/27 estrictos, 10/12 en tutor y 13,0 t/s); el 12-dic lo reemplazó Ling-3.0-tiny tras la batería de generación (22,5/45 frente a 11,0/45) y MiniCPM5-2B queda en disco como rollback.

## Highlights

- **Denso pequeño con receta escalada**: mismo entrenamiento que el 1B pero con más capacidad; arquitectura estándar `LlamaForCausalLM`, sin kernels custom ni fork del modelo.
- **Post-entreno SFT + RL + OPD**: 400B tokens de SFT con deep-thinking, luego profesores RL especializados (mates, código, agentes, escritura) destilados con On-Policy Distillation desde 16 expertos. Ganancia reportada de ~+11 puntos en razonamiento y ~+7 en agentic frente al SFT base.
- **Datos abiertos (familia UltraData)**: publican UltraX (web pretrain), UltraData-Code (gestión por niveles L0–L3), UltraData-SFT-Agent-2609 (500K muestras agente) y UltraData-RL-2609 (80K+ muestras RL).
- **Tool-use nativo con parser dedicado**: emite tool calls estilo XML; SGLang lo convierte a formato OpenAI con `--tool-call-parser minicpm5` (backend recomendado para agentes).
- **Ecosistema de formatos amplio**: checkpoints Base / Midtrain / SFT / final, más GGUF (llama.cpp/Ollama), MLX 4bit (Apple Silicon), GPTQ 4bit, LiteRT y modelo draft DSpark para speculative decoding.

## Detalle técnico

| | |
|---|---|
| Capas | 42, GQA con 16 heads Q y 2 KV |
| Contexto extendido | no documentado (nativo 128K) |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp (GGUF), Ollama, LM Studio, MLX, LiteRT |

## Resumen esquemático de benchmarks

Comparativa según la model card oficial (valores del vendor, reproducidos internamente salvo † de Artificial Analysis). Escala 0–100:

| Benchmark | MiniCPM5-2B | Qwen3.5-2B | LFM2.5-2.6B | Qwen3.5-4B (ref. mayor) |
|---|---|---|---|---|
| LiveCodeBench v6 (código) | 69.1 | 20.2 | 42.1 | 56.4 |
| AIME 2025 (mates) | 86.5 | 29.6 | 41.9 | 78.8 |
| MATH-500 (mates) | 94.6 | 85.8 | 89.6 | 99.0 |
| IFEval (instrucciones) | 86.7 | 77.5 | 93.4 | 90.2 |
| MMLU-Pro (conocimiento) | 70.8 | 64.3 | 65.2 | 78.0 |
| AA-LCR (contexto largo) | 59.0 | 28.7 | 5.3 | 61.0 |
| BFCL v4 (tool-use) | 66.6 | 43.6 | 61.1 | 56.8 |
| SWE-bench Verified (agente código) | 46.4 | 5.0 | 6.0 | 33.6 |

Lectura rápida: domina con claridad su rango de 2B en código, mates, contexto largo y agentes (SWE-bench, GAIA 88.7); en conocimiento general amplio (MMLU-Pro) queda por debajo del Qwen3.5-4B, y en IFEval puro lo supera LFM2.5-2.6B. Promedio reportado 53.9, por encima de los 4B incluidos en su tabla.

### Artificial Analysis: última versión (consultado 2026-11-11)

- **AA Progress Index v1: 221** ([MiniCPM5-2B en AA](https://artificialanalysis.ai/models/minicpm5-2b)). Es el índice que AA usa ahora en la comparativa de modelos open source pequeños; no es comparable con el Intelligence Index v4.3.2.
- **AA Intelligence Index v5.0.1: N/A** en la ficha del modelo.
- **Histórico:** Intelligence Index v4.3.2 = 12, consultado vía Wayback el 2026-10-15.

### Histórico: Artificial Analysis v4.3.2 (consulta original)

- [Página del modelo en AA](https://artificialanalysis.ai/models/minicpm5-2b): Intelligence Index **12 (v4.3.2, según la copia de AA del 2026-10-15 en Wayback Machine)**; en la web actual AA muestra v5.0 sin valor (N/A). Según el índice v4.3, marcó 13 y, en v4.2, 15.
- Los valores con † en la tabla de arriba vienen ya del release oficial de AA según el vendor: SciCode 26.3, HLE 8.9, GPQA-Diamond 70.2, AA-LCR 59.0, τ³-Banking 20.8, Terminal-Bench v2.1 8.6, GDPval-AA v2 19.6. El resto (AIME, MATH-500, LiveCodeBench, SWE-bench, BFCL…) son reproducciones internas de OpenBMB, aún sin réplica externa fila a fila.
- Lectura: AA valida el compuesto (12 en v4.3.2), pero no cada fila del vendor; el SWE-bench Verified 46.4 en 2.5B sigue siendo el dato que más conviene reproducir antes de darlo por bueno en producción.

## Pruebas en ia.local y relevo por Ling (2026-12-11/12)

- **4 modelos de ia.local (11-dic)**: `MiniCPM5-2B-IQ4_XS.gguf` (1,40 GB) en CPU (ik_llama.cpp `5975424`, 2 hilos, KV Q8) dio pp512 43,7 / pp2048 39,3 / tg128 **13,0 t/s**, **16/27 estrictos**, tools 3/3 y **10/12 en el tutor de inglés** (el mejor de los cuatro). Se desplegó en `llama-advanced.service` (`:8083`, alias `met-local`, `-c 8192`, `-n 4096`, `--reasoning off`, `--parallel 1`); smoke real 13,5 t/s.
- **Batería de generación B1/B2 (12-dic)**: frente a Ling-3.0-tiny, MiniCPM5-2B obtuvo **11,0/45** frente a **22,5/45** (9 encargos largos). Genera a 11,9-12,7 t/s (vs 21,6-22,1), con ~399 s totales (vs ~501) y consume 1,4 GB de RAM (vs 4,82). Sus fallos son de fondo: copia el enunciado, responde en español cuando debe ser inglés, deja placeholders y claves inventadas; el JSON llegó a ser inválido. No sirve como modelo de generación de material.
- **Relevo**: el 12-dic `llama-advanced` pasó a Ling-3.0-tiny Q4_K_M en el mismo puerto y alias; MiniCPM5-2B quedó en disco como rollback (backup de la unidad `llama-advanced.service.bak-minicpm5-2b-20261212`). Para tutor interactivo empata con Ling en 10/12 y consume 3,4 GB menos de RAM; para generar material, Ling es claramente mejor con guardarraíles.

## Configuración recomendada

- **Sampling oficial**: `temperature=1.0, top_p=0.95`.
- **Thinking**: se activa con `enable_thinking=True` en `apply_chat_template`; salida de razonamiento larga para mates/código.
- **Longitud de salida**: ejemplos oficiales usan `max_tokens=128` / `max_new_tokens=128` para pruebas cortas; subir a varios miles en razonamiento y agentes.

```bash
# vLLM (vllm>=0.21)
vllm serve openbmb/MiniCPM5-2B --port 8000

# SGLang (recomendado para tool calling)
python -m sglang.launch_server --model-path openbmb/MiniCPM5-2B --port 30000
python -m sglang.launch_server --model-path openbmb/MiniCPM5-2B --port 30000 \
  --tool-call-parser minicpm5

# SGLang + speculative decoding (draft DSpark, misma salida del target)
python -m sglang.launch_server \
  --model-path openbmb/MiniCPM5-2B --trust-remote-code \
  --speculative-algorithm DSPARK \
  --speculative-draft-model-path openbmb/MiniCPM5-2B-DSpark \
  --speculative-dspark-block-size 7 --port 30000

# Transformers
pip install -U "transformers>=5.6" accelerate torch
```

Notas: al ser arquitectura Llama estándar, carga directa sin código custom. Para GGUF/Ollama/LM Studio usar [MiniCPM5-2B-GGUF](https://huggingface.co/openbmb/MiniCPM5-2B-GGUF); en Apple Silicon, [versión MLX 4bit](https://huggingface.co/openbmb/MiniCPM5-2B-MLX). Variante solo-SFT ([MiniCPM5-2B-SFT](https://huggingface.co/openbmb/MiniCPM5-2B-SFT)) disponible si se quiere el checkpoint previo a RL/OPD.

Sources:
- [openbmb/MiniCPM5-2B en Hugging Face](https://huggingface.co/openbmb/MiniCPM5-2B)
- [MiniCPM4 Tech Report (arXiv 2506.07900)](https://arxiv.org/pdf/2506.07900)
- [Tiered Data Management (arXiv 2602.09003)](https://arxiv.org/pdf/2602.09003)
- [MiniCPM5-2B en Artificial Analysis](https://artificialanalysis.ai/models/minicpm5-2b)
- [Pruebas de los 4 modelos de ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-4models-20261211/INFORME.md)
- [Batería de generación B1/B2 y relevo por Ling](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-myteacher-generation-20261212/INFORME.md)
