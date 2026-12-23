---
title: Modelos LLM open source
description: "Comparativa de 49 modelos open source para ejecución local, ordenada por el Progress Index de Artificial Analysis, con benchmarks y configuración recomendada."
---

Resúmenes de modelos LLM open source pensados para ejecución local (plantilla: `content/templates/modelo-llm.md`). El catálogo incluye modelos instalados, probados pero no instalados y descartados; el estado de cada uno se resume en la sección [Estado en ia-lab](#estado-en-ia-lab-2026-12-23).

La tabla está ordenada por el **Progress Index v1 de Artificial Analysis** (consultado el 2026-12-19), de mayor a menor. Los modelos sin entrada en AA van al final, en orden alfabético. Los valores se refrescan con la tabla pública de AA/BenchLeader; las fichas conservan la fecha de su propia consulta y los valores históricos del Intelligence Index v4.3.2.

## Últimas pruebas en ia-lab (noviembre-diciembre 2026)

| Modelo | Fecha | Resultado clave | Veredicto |
|---|---|---|---|
| <a href="./qwen4-35b-a3b">Qwen4-35B-A3B</a> | 2026-12-22 / 23 | Strata 0.2.37 + DFlash2: 95,5 / 102,9 t/s @128K; 256K diario 83,9 / 88,0; 512K 74,7 / 82,8; llama.cpp con lote 4.096: 1.346 t/s prefill y 41-45 t/s | **Instalado, techo (Q3 por defecto)** |
| <a href="./qwen4-35b-a3b">Qwen4-35B-A3B (Swift, UkisAI)</a> | 2026-12-23 | 88 / 94 t/s @256K; 58/64 contenido (Q3 62/64); 11/12 tareas de código (Q3 10/12) con −33 % tokens | En pruebas en Strata |
| <a href="./cascade-3-30b-a3b">Cascade-3-30B-A3B</a> | 2026-12-20 / 22 | 55 t/s @128K, 52 @192K y 47 @256K; 54/64 directo; tools 4/4 con thinking; agent-real PASS 103 s (Qwen4 Strata 39 s) | **Instalado, alternativa de coding (texto, con thinking)** |
| <a href="./qwen3.6-35b-a3b">Qwen3.6-35B-A3B</a> | 2026-12-22 / 23 | 128K: 754 t/s prefill y 36,8 / 38,1 t/s; 32K 1.403; 256K KV-Q8 16 t/s | Retirado para liberar espacio (23-dic) |
| <a href="./ling-3.0-tiny">Ling-3.0-tiny</a> | 2026-12-22 / 23 | 125 t/s @115K; `ngram-simple` 185 → 1.005 t/s al editar; DFlash descartado; 22,5/45 en generación en ia.local | **Instalado, recomendado** |
| <a href="./lfm3-1.7b">LFM3-1.7B</a> | 2026-12-23 | DFlash2 + n-gramas: 268 prosa / 403 código; 140 t/s @115K; 256K no fiable (0-2/3) | **Instalado, recomendado** |
| <a href="./gemma-4-e4b">Gemma-4-E4B</a> | 2026-12-17 | MTP×3 62,5 t/s @129K; 256K YaRN×2 a 33 t/s; KV f16 obligatoria | Instalado, mantener |
| <a href="./spark-x2.6-4b">Spark-X2.6-4B</a> | 2026-12-17 / 23 | DSpark×4: 53,2 t/s @82K (96K KV-Q8) y 104,3 @28K; 192K máximo; v1.2.0 −5,6 % prefill | Retirado para liberar espacio (23-dic) |
| <a href="./unlimited-svg">Unlimited-SVG</a> | 2026-12-18 | Imagen → SVG; 285-354 t/s, 6/6 SVG válidos, 7.265 MiB pico | **Instalado (build parcheado)** |
| <a href="./inkling-2-mini">Inkling-2-Mini</a> | 2026-12-20 | Strata SQ-10: 23 t/s corto/32K y 5,9 @128K; 60/64 con low; retirado definitivamente | Retirado |
| <a href="./gemma-4-26b-a4b">Gemma-4-26B-A4B QAT</a> | 2026-11-11 / 12-04 | MTP: 59 t/s corto y 48,8 @12K con 842 MiB | Retirado por espacio |
| <a href="./groot-19b-a3b">Groot-19B-A3B</a> | 2026-12-03 | 56/64 directas; 52,4 t/s @8K; 34,9 @128K; 14,3 @256K | Retirado por espacio |
| <a href="./minicpm5-15b-a2.5b">MiniCPM5-15B-A2.5B</a> | 2026-12-08 | 88,9 t/s corto; 35,1 @128K; AA 11 | Retirado frente a Qwen4 |
| <a href="./nanbeige4.3-3b">Nanbeige4.3-3B</a> | 2026-12-11 | DFlash2 2,1-4,4×, pero a 128K no cabe; 14/16 thinking | Retirado de nuevo |
| <a href="./lfm3-1.7b">LFM3-1.7B-Looped</a> | 2026-12-09 | −12 % de velocidad; sin mejora de calidad; recall 0/3 @129K | Descartado |
| <a href="./ternary-bonsai-2-27b">Ternary-Bonsai-2-27B</a> | 2026-12-17 | PTQ1_0 en core v1.2.0 solo CPU/Metal/SYCL; CUDA sigue en PR | Retirado |
| <a href="./qwen3.5-0.8b">Qwen3.5-0.8B</a> | 2026-12-12 | ia.local: 30,9 t/s, 11/27; elegido para `llama-fast` (VM) | Probado / desplegado en ia.local |
| <a href="./minicpm5-2b">MiniCPM5-2B</a> | 2026-12-12 | ia.local: reemplazado por Ling en `llama-advanced`; generación 11,0/45 vs 22,5/45 | Rollback en ia.local |
| <a href="./ternary-bonsai-2-2b">Ternary-Bonsai-2-2B</a> | 2026-11-18 | ia.local CPU: 23,9 t/s; 16/32; inventó datos en Hermes | Descartado |

Detalle completo en las fichas de cada modelo y en los informes de [ia-lab](https://github.com/developer-iperez/ia-lab/tree/main/results/agents). Los candidatos de la VM `ia.local` (Qwen3.5-2B, Qwen3-0.6B, Qwen2.5-0.5B, LFM2.5-1.2B, LFM2.5-350M, Qwen3-1.7B, Falcon3-1B, Falcon-H1-0.5B, Granite-4.0-H-1B y Gemma-3-1B) tienen ficha propia y no se conservan en el portátil principal.

## Benchmark local AA-local (2026-12-12)

Barrido con los mismos prompts y el hardware del portátil (RTX 5060 Laptop 8 GB). `AA-local` solo cubre el 20 % ejecutable del índice AA v4.3.2 (Omniscience 15 % + AA-LCR 5 %) y **no es comparable** con el índice completo; `Strata` usó muestra `quick` y el resto `fast`.

| Modelo | AA v4.3.2 | AA-local | AA-local acc | Omni acc | AA-LCR | MMLU-Pro | GSM8K | IFEval | HumanEval | Decode corto / 128K |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Strata Qwen4 IQ3_XXS (quick) | 18 | **41,2** | **32,2** | 20,7 % | 66,7 % | 62,0 % | 95,3 % | 77,5 % | 83,0 % | 142,8 / 117,0 t/s |
| Qwen4 IQ4_XS (fast) | 18 | 33,3 | 29,2 | 16,7 % | 66,7 % | 66,7 % | 93,8 % | 70,0 % | 75,0 % | 49,1 / 43,3 t/s |
| Qwen3.6-35B-A3B (fast) | 18 | 24,2 | 22,5 | 30,0 % | 0,0 %* | 47,6 % | 93,8 % | 70,0 % | **91,7 %** | 19,6 / 30,3 t/s |
| Gemma-4-E4B (fast) | 9 | 24,2 | 18,3 | 13,3 % | 33,3 % | 33,3 % | 87,5 % | 50,0 % | 75,0 % | 76,2 / 44,3 t/s |
| Spark-X2.6-4B (fast) | — | 15,8 | 10,0 | 13,3 % | 0,0 %* | 9,5 % | 75,0 % | 60,0 % | 83,3 % | 84,9 / 33,6 t/s |
| LFM3-1.7B (fast) | — | 11,7 | 2,5 | 3,3 % | 0,0 %* | 23,8 % | 25,0 %** | 50,0 % | 50,0 % | 204,9 / 103,0 t/s |
| Ling-3.0-tiny (fast) | 11 | 9,2 | 0,0 | 0,0 % | 0,0 %* | 47,6 % | 93,8 % | 40,0 % | 83,3 % | 185,4 / 123,0 t/s |
| MiniCPM5-1B (fast) | 9 | 25,0 | 0,0 | 0,0 % | 0,0 % | 9,5 % | 31,2 % | 50,0 % | 58,3 % | 271,5 / 87,5 t/s |

\* AA-LCR con solo 3 preguntas y 192 tokens de salida: respuestas truncadas, no es una medida real de contexto largo. \*\* GSM8K de LFM3 inválido por 15/16 truncadas. `AA-local` premia la abstención en Omniscience; por eso MiniCPM5-1B tiene 25,0 con 0,0 de acierto real. El detalle y las advertencias metodológicas están en [benchmarks/INFORME.md](https://github.com/developer-iperez/ia-lab/blob/main/results/benchmarks/INFORME.md).

## Fichas

- [[models/qwen4-35b-a3b|Qwen4-35B-A3B]]
- [[models/inkling-2-mini|Inkling 2 Mini]]
- [[models/nanbeige4.3-3b|Nanbeige4.3-3B]]
- [[models/k2-horizon-mova-36b-a4b|K2-Horizon-MoVA-36B-A4B]]
- [[models/minicpm5-15b-a2.5b|MiniCPM5-15B-A2.5B]]
- [[models/qwen3.6-35b-a3b|Qwen3.6-35B-A3B]]
- [[models/k2-horizon-7b|K2-Horizon-7B]]
- [[models/gemma-4-26b-a4b|Gemma-4-26B-A4B]]
- [[models/qwen3.5-9b|Qwen3.5-9B]]
- [[models/k2-horizon-4b|K2-Horizon-3.7B (4B)]]
- [[models/ling-3.0-tiny|Ling-3.0-tiny]]
- [[models/qwen3.5-4b|Qwen3.5-4B]]
- [[models/lfm3-1.7b|LFM3-1.7B]]
- [[models/minicpm5-2b|MiniCPM5-2B]]
- [[models/granite-4.2-8b|Granite-4.2-8B]]
- [[models/granite-4.2-3b|Granite-4.2-3B]]
- [[models/g9v3|G9v3-3B]]
- [[models/gemma-4-e4b|Gemma-4-E4B]]
- [[models/llama-3.1-nemotron-nano-4b|Llama-3.1-Nemotron-Nano-4B]]
- [[models/qwen3.5-2b|Qwen3.5-2B]]
- [[models/nvidia-nemotron3-nano-4b|NVIDIA-Nemotron-3-Nano-4B]]
- [[models/lfm2.5-2.6b|LFM2.5-2.6B]]
- [[models/minicpm5-1b|MiniCPM5-1B]]
- [[models/lfm2.5-8b-a1b|LFM2.5-8B-A1B]]
- [[models/gemma-4-e2b|Gemma-4-E2B]]
- [[models/qwen3.5-0.8b|Qwen3.5-0.8B]]
- [[models/gemma-3n-e2b|Gemma-3n-E2B]]
- [[models/cascade-3-30b-a3b|Cascade-3-30B-A3B]]
- [[models/falcon-h1-0.5b-instruct|Falcon-H1-0.5B-Instruct]]
- [[models/falcon3-1b-instruct|Falcon3-1B-Instruct]]
- [[models/gemma-3-1b|Gemma-3-1B]]
- [[models/granite-4.0-h-1b|Granite-4.0-H-1B]]
- [[models/groot-19b-a3b|Groot-19B-A3B]]
- [[models/lfm2.5-1.2b|LFM2.5-1.2B]]
- [[models/lfm2.5-350m|LFM2.5-350M]]
- [[models/minicpm-v-4.7-1b|MiniCPM-V-4.7-1B]]
- [[models/neohorse-1-4b|NeoHorse-1-4B]]
- [[models/qwen2.5-0.5b-instruct|Qwen2.5-0.5B-Instruct]]
- [[models/qwen3-0.6b|Qwen3-0.6B]]
- [[models/qwen3-1.7b|Qwen3-1.7B]]
- [[models/smollm3-3b|SmolLM3-3B]]
- [[models/spark-x2.5-1.7b|Spark-X2.5-1.7B]]
- [[models/spark-x2.5-4b|Spark-X2.5-4B]]
- [[models/spark-x2.6-4b|Spark-X2.6-4B]]
- [[models/ternary-bonsai-2-27b|Ternary-Bonsai-2-27B]]
- [[models/ternary-bonsai-2-2b|Ternary-Bonsai-2-2B]]
- [[models/ternary-bonsai-2-4b|Ternary-Bonsai-2-4B]]
- [[models/ternary-bonsai-2-9b|Ternary-Bonsai-2-9B]]
- [[models/unlimited-svg|Unlimited-SVG]]

## Comparativa

Tabla mantenida a mano: cada modelo nuevo suma una fila. Detalle completo en su nota.

| Modelo | Parámetros | Contexto nativo | Arquitectura | Índice AA (Progress v1) | Fuerte en | Modalidad | Licencia |
|---|---|---|---|---|---|---|---|
| <a href="./qwen4-35b-a3b">Qwen4-35B-A3B</a> | 35B MoE (3B activos) + 20,5B PLE | 1M | híbrida Gated DeltaNet + Qwen Sparse Attention; MoE 256 (8+1) | 305,1 | agentes de largo horizonte, código, contexto 1M | texto+imagen+vídeo | Apache 2.0 |
| <a href="./inkling-2-mini">Inkling 2 Mini</a> | 26,4B MoE (3,4B únicos / 5,4B efectivos) | 1M | looped transformer (24 capas, 12 ×3); MoE 128 (8) | 299,7 | agentes/código, tool use | texto+imagen | Apache 2.0 |
| <a href="./nanbeige4.3-3b">Nanbeige4.3-3B</a> | 4,17B denso (3B no-embedding) | 512K | looped transformer (22 capas ×2) | 281,4 | agentes y terminal en 3B | solo texto | Apache 2.0 |
| <a href="./k2-horizon-mova-36b-a4b">K2-Horizon-MoVA-36B-A4B</a> | 36B MoE (4B activos) | 512K | MoE + MoVA (100 expertos, top-8) | 275,2 | agentes, código, contexto largo | solo texto | Apache 2.0 |
| <a href="./minicpm5-15b-a2.5b">MiniCPM5-15B-A2.5B</a> | 15B MoE (2,5B activos) | 512K | MoE 160 expertos (16+1), GQA 32/2 | 264,2 | agentes on-device, razonamiento | solo texto | Apache 2.0 |
| <a href="./qwen3.6-35b-a3b">Qwen3.6-35B-A3B</a> | 35B MoE (3B activos) | 262K | híbrida Gated DeltaNet + atención, MoE | 260,3 | calidad local, agentes | texto+imagen+vídeo | Apache 2.0 |
| <a href="./k2-horizon-7b">K2-Horizon-7B</a> | ~7B denso | 512K | densa GQA (36 capas) | 255,9 | agente/código, ventana media | solo texto | Apache 2.0 |
| <a href="./gemma-4-26b-a4b">Gemma-4-26B-A4B</a> | 25,2B MoE (3,8B activos) | 256K | MoE con ventana deslizante + capa global | 243,1 | razonamiento, multimodal | texto+imagen | Apache 2.0 |
| <a href="./qwen3.5-9b">Qwen3.5-9B</a> | ~9B denso | 256K | híbrida Gated DeltaNet + atención completa | 239,5 | calidad puntual, visión | texto+imagen+vídeo | Apache 2.0 |
| <a href="./k2-horizon-4b">K2-Horizon-3.7B (4B)</a> | 3,7B denso | 512K | densa GQA (36 capas) | 238,8 | agente/código en ventana corta | solo texto | Apache 2.0 |
| <a href="./ling-3.0-tiny">Ling-3.0-tiny</a> | 7,9B MoE (1,3B activos) | 128K (256K vía YaRN) | híbrida-lineal KDA+MLA 3:1, 128 expertos (8+1) | 236,1 | agentes on-device, velocidad, contexto largo | solo texto | MIT |
| <a href="./qwen3.5-4b">Qwen3.5-4B</a> | ~4,66B denso | 262K (1M vía YaRN) | híbrida Gated DeltaNet + atención completa | 231,1 | instrucciones, contexto largo, visión | texto+imagen+vídeo | Apache 2.0 |
| <a href="./lfm3-1.7b">LFM3-1.7B</a> | 1,73B denso | 256K | híbrida convolución + atención (24 capas) | 228,6 | agente ligero rápido, 16 idiomas | solo texto | LFM Open License 1.0 |
| <a href="./minicpm5-2b">MiniCPM5-2B</a> | ~2,5B denso | 128K | Llama GQA (42 capas) | 221,6 | código, mates, agentes/tool-use | solo texto | Apache 2.0 |
| <a href="./granite-4.2-8b">Granite-4.2-8B</a> | 8B denso | 128K (512K ext.) | denso GQA (40 capas) | 214,8 | razonamiento, código, agentes | solo texto | Apache 2.0 |
| <a href="./granite-4.2-3b">Granite-4.2-3B</a> | 3B denso | 128K (512K ext.) | denso GQA (40 capas) | 196,3 | razonamiento, código, agentes | solo texto | Apache 2.0 |
| <a href="./g9v3">G9v3-3B</a> | ~3B denso | 128K | densa GQA (52 capas) | 190,8 | QA de documento largo | solo texto | Apache 2.0 |
| <a href="./gemma-4-e4b">Gemma-4-E4B</a> | 4,5B efectivos (8B total) | 128K (256K experimental con YaRN) | densa híbrida local+global, PLE | 187,3 | multimodal compacto, código, agentes | texto+imagen+vídeo+audio | Apache 2.0 |
| <a href="./llama-3.1-nemotron-nano-4b">Llama-3.1-Nemotron-Nano-4B</a> | 4,5B denso | 128K | Llama GQA (32 capas) | 183* | razonamiento, RAG, tool calling | solo texto | NVIDIA Open Model License |
| <a href="./qwen3.5-2b">Qwen3.5-2B</a> | ~2B denso | 262K | híbrida Gated DeltaNet + atención completa (24 capas) | 177,8 | uso local en CPU, español, multimodal | texto+imagen+vídeo | Apache 2.0 |
| <a href="./nvidia-nemotron3-nano-4b">NVIDIA-Nemotron-3-Nano-4B</a> | 3,97B | 262K | híbrida Mamba-2 + 4 atención | 177,1 | retrieval en ventana corta, edge | solo texto | NVIDIA Nemotron Open Model License |
| <a href="./lfm2.5-2.6b">LFM2.5-2.6B</a> | 2,69B denso | 128K | híbrida convolución + GQA | 172,2 | agentes/herramientas on-device, eficiencia | solo texto | LFM Open License 1.0 |
| <a href="./minicpm5-1b">MiniCPM5-1B</a> | ~1,08B denso | 128K | Llama GQA (24 capas) | 168,7 | velocidad máxima, agentes simples | solo texto | Apache 2.0 |
| <a href="./lfm2.5-8b-a1b">LFM2.5-8B-A1B</a> | 8,3B MoE (1,5B activos) | 128K | híbrida conv + GQA (24 capas) | 168,6 | agentes/tool use, multilingüe | solo texto | LFM Open License 1.0 |
| <a href="./gemma-4-e2b">Gemma-4-E2B</a> | 2,3B efectivos (5,1B total) | 128K | densa híbrida local+global, PLE | 165,6 | on-device/móvil, multimodal ligero | texto+imagen+vídeo+audio | Apache 2.0 |
| <a href="./qwen3.5-0.8b">Qwen3.5-0.8B</a> | ~0,8B denso | 262K | híbrida Gated DeltaNet + atención completa (24 capas) | 131,3 | velocidad en CPU, resumen, multimodal | texto+imagen+vídeo | Apache 2.0 |
| <a href="./gemma-3n-e2b">Gemma-3n-E2B</a> | 6B brutos (2,3B efectivos) | 32K | MatFormer/PLE | 127,3 | multimodal on-device | texto+imagen+vídeo+audio | Gemma |
| <a href="./cascade-3-30b-a3b">Cascade-3-30B-A3B</a> | 31,58B MoE (~3B activos, 128 expertos) | 1M | híbrida 23 Mamba-2 + 23 MoE + 6 atención NoPE (52 capas) | — | coding agéntico, terminal (con thinking) | solo texto | OpenMDW-1.1 |
| <a href="./falcon-h1-0.5b-instruct">Falcon-H1-0.5B-Instruct</a> | ~0,5B híbrido | 16K | Transformer + Mamba (36 capas) | — | experimento de arquitectura híbrida | solo texto | Falcon LLM License |
| <a href="./falcon3-1b-instruct">Falcon3-1B-Instruct</a> | ~1B denso | 8K | Llama GQA (18 capas) | — | multilingüe EN/FR/ES/PT | solo texto | Falcon LLM License |
| <a href="./gemma-3-1b">Gemma-3-1B</a> | ~1B denso | 32K | Gemma 3 denso (26 capas) | — | chat/resumen sin tools, 140+ idiomas | solo texto | Gemma |
| <a href="./granite-4.0-h-1b">Granite-4.0-H-1B</a> | ~1B (1,46B en GGUF) | 128K | híbrida Mamba-2 + atención (40 capas) | — | tools, RAG, 12 idiomas | solo texto | Apache 2.0 |
| <a href="./groot-19b-a3b">Groot-19B-A3B</a> | 19B MoE (3B activos) | 256K (~1M vía YaRN) | híbrida 30 lineales + 10 atención; MoE 128 (8+1) | — | agentes/código con ventana 256K | texto+imagen | Apache 2.0 |
| <a href="./lfm2.5-1.2b">LFM2.5-1.2B</a> | ~1,2B híbrido | 128K | conv + GQA (16 capas) | — | edge/CPU, contexto largo pequeño | solo texto | LFM Open License 1.0 |
| <a href="./lfm2.5-350m">LFM2.5-350M</a> | ~350M híbrido | 128K | conv + GQA (16 capas) | — | velocidad extrema en CPU (no fiable) | solo texto | LFM Open License 1.0 |
| <a href="./minicpm-v-4.7-1b">MiniCPM-V-4.7-1B</a> | ~1,3B denso | no documentado | multimodal (visión + texto) | — | visión y texto en GPU modesta | texto+imagen+vídeo | Apache 2.0 |
| <a href="./neohorse-1-4b">NeoHorse-1-4B</a> | ~4B denso | 256K | Qwen3.5-4B post-entrenado | — | agentes, tool use | solo texto | Apache 2.0 |
| <a href="./qwen2.5-0.5b-instruct">Qwen2.5-0.5B-Instruct</a> | 0,49B denso | 32K | Qwen2 GQA (24 capas) | — | velocidad en CPU y contexto medio | solo texto | Apache 2.0 |
| <a href="./qwen3-0.6b">Qwen3-0.6B</a> | 0,6B denso | 32K (131K YaRN) | Qwen3 GQA (28 capas) | — | latencia ultrabaja, chat corto | solo texto | Apache 2.0 |
| <a href="./qwen3-1.7b">Qwen3-1.7B</a> | 1,7B denso | 32K (131K YaRN) | Qwen3 GQA (28 capas) | — | tools en CPU, tareas cortas | solo texto | Apache 2.0 |
| <a href="./smollm3-3b">SmolLM3-3B</a> | 3B denso | 64K (128K vía YaRN) | GQA + NoPE (36 capas) | — | razonamiento dual, tool calling | solo texto | Apache 2.0 |
| <a href="./spark-x2.5-1.7b">Spark-X2.5-1.7B</a> | 1,7B denso | 1M | híbrida full + SWA (1:3) | — | instrucciones, eficiencia on-device | solo texto | Apache 2.0 |
| <a href="./spark-x2.5-4b">Spark-X2.5-4B</a> | 4B denso | 1M | híbrida full + SWA (1:3) | — | agentes, código, matemáticas | solo texto | Apache 2.0 |
| <a href="./spark-x2.6-4b">Spark-X2.6-4B</a> | 4,11B denso | 1M | híbrida full + SWA (1:3), 36 capas | — | agentes, tool use, código, 1M; DSpark | solo texto | Apache 2.0 |
| <a href="./ternary-bonsai-2-27b">Ternary-Bonsai-2-27B</a> | ~27,36B denso (ternario PTQ1_0) | 262K | híbrida lineal + completa (~75/25) | — | agente/código de gama alta en 8 GB | texto+imagen | Apache 2.0 |
| <a href="./ternary-bonsai-2-2b">Ternary-Bonsai-2-2B</a> | ~2B denso (ternario PQ2_0/Q2_0) | 262K | híbrida lineal + completa (3:1) | — | experimento ternario en CPU | texto+imagen | Apache 2.0 |
| <a href="./ternary-bonsai-2-4b">Ternary-Bonsai-2-4B</a> | ~4,2B denso (ternario Q2_0) | 256K | híbrida lineal + completa (3:1) | — | ventana grande en GPU modesta | texto+imagen | Apache 2.0 |
| <a href="./ternary-bonsai-2-9b">Ternary-Bonsai-2-9B</a> | ~9B denso (ternario Q2_0) | 256K | híbrida lineal + completa (3:1) | — | 9B entero en 8 GB de VRAM | texto+imagen | Apache 2.0 |
| <a href="./unlimited-svg">Unlimited-SVG</a> | ~3,34B MoE (~0,5B activos) | 32K (hasta 30K de SVG) | DeepEncoder + LM MoE de 12 capas (64+2 expertos, 6 activos) | — | imagen → SVG editable | imagen → SVG | MIT |

**Índice AA** = [Artificial Analysis](https://artificialanalysis.ai/) **Progress Index v1**, consultado el 2026-12-19 en la tabla pública de AA/BenchLeader. Es una escala estable basada en teoría de respuesta al ítem y **no es comparable** con el Intelligence Index v4.3.2 ni con el v5.0.2. `—` = sin entrada en AA; `*` = sin entrada actual, se conserva el último valor consultado (2026-11-11). Los valores pueden moverse ligeramente cuando AA añade modelos nuevos; las fichas indican la fecha de su propia consulta.

## Estado en ia-lab (2026-12-23)

Inventario y veredictos de `ia-lab/MODELS.md` y de la VM `ia.local`. Las velocidades son las medidas en la RTX 5060 Laptop 8 GB + 32 GB de RAM salvo donde se indique CPU/`ia.local`.

| Modelo | Estado | Fecha | Notas |
|---|---|---|---|
| Qwen4-35B-A3B | **Instalado, recomendado (techo)** | 2026-12-23 | Strata 0.2.37 + DFlash2: 95,5 / 102,9 t/s @128K, 256K diario 83,9 / 88,0 (942 MiB) y 512K 74,7 / 82,8; llama.cpp IQ4_XS con lote 4.096: 1.346 t/s prefill y 41-45 t/s; IQ4_XS en Strata retirado |
| Qwen4-35B-A3B (Swift, UkisAI) | En pruebas (Strata) | 2026-12-23 | UkisAI GSQ-RCO IQ3_XXS: 88 / 94 t/s @256K; 58/64 contenido (Q3 62/64); 11/12 tareas de código (Q3 10/12) con −33 % tokens; Q3 sigue por defecto |
| Cascade-3-30B-A3B | **Instalado, alternativa de coding (texto)** | 2026-12-22 | LayerFit-IQ4_NL 16,74 GiB; 55 t/s @128K, 52 @192K y 47 @256K; 54/64 directo; tools 4/4 con thinking (1/4 sin él); agent-real PASS 103 s (Qwen4 Strata 39 s) |
| Qwen3.6-35B-A3B | Retirado para liberar espacio (no descartado) | 2026-12-23 | 128K: 754 t/s prefill y 36,8-38,1 t/s; 32K 1.403 t/s; 256K KV-Q8 16 t/s; GGUF borrado y preset `qwen36` eliminado |
| Spark-X2.6-4B | Retirado para liberar espacio (no descartado) | 2026-12-23 | Q4_K_M y DSpark borrados; 96K KV-Q8 + DSpark×4 a 53,2 t/s @82K; perfiles conservados por si se vuelve a descargar |
| Ling-3.0-tiny | **Instalado, recomendado** | 2026-12-22 | 125 t/s @115K (f16, 1.868 MiB libres); `ngram-simple` 185→1.005 t/s al editar; DFlash descartado; en ia.local es `llama-advanced` (generación 22,5/45 vs 11,0 de MiniCPM5-2B) |
| LFM3-1.7B | **Instalado, recomendado** | 2026-12-23 | DFlash2 + n-gramas por defecto: 268 prosa / 403 código / 140 t/s @115K; 34/64; 256K no fiable (0-2/3 recall); reemplazado en ia.local por Qwen3.5-0.8B |
| Gemma-4-E4B | Instalado, mantener | 2026-12-17 | 128K full-GPU con MTP×3 a 62,5 t/s; KV f16 obligatoria; 256K experimental con YaRN×2 |
| MiniCPM5-1B | Instalado, mantener | 2026-12-12 | 1 GB, ~80 t/s, tools; velocidad máxima y agentes simples |
| Unlimited-SVG | **Instalado (build parcheado)** | 2026-12-18 | Q8_0 + mmproj BF16 en `/datos2`; 285-354 t/s; requiere llama.cpp con parche `unlimitedsvg` |
| Groot-19B-A3B | Retirado (no descartado) | 2026-12-04 | 56/64; 52,4 t/s @8K; 34,9 @128K; 14,3 @256K |
| Gemma-4-26B-A4B | Retirado (no descartado) | 2026-12-04 | QAT con MTP: 48,8 t/s @12K; borrado para liberar espacio |
| Inkling-2-Mini | Retirado | 2026-12-20 | Reintentado con Strata SQ-10: 22,7-24,1 t/s corto/32K y 5,9 @128K; 60/64 con low; agent-real PASS 92,5 s; borrado definitivamente |
| MiniCPM5-15B-A2.5B | Retirado | 2026-12-08 | 35,1 t/s @128K y 447 MiB; AA 11 frente a Qwen4 18 |
| Nanbeige4.3-3B | Retirado | 2026-12-11 | 44,7 t/s corto; DFlash2 hasta 4,4× pero sin 128K; KV ~176 KiB/token |
| Ternary-Bonsai-2-27B | Retirado (incompatible) | 2026-12-17 | PTQ1_0 en core v1.2.0 solo CPU/Metal/SYCL; CUDA abierto en PR #29676; sin fork |
| LFM3-1.7B-Looped | Descartado | 2026-12-09 | −12 % de velocidad, sin mejora de calidad; es Base |
| Qwen3.5-0.8B | Probado / desplegado en ia.local | 2026-12-12 | CPU: 30,9 t/s, 11/27; elegido para `llama-fast` (:8082) con 29,3 t/s de resumen |
| Qwen3.5-2B | Probado, no instalado (ia.local) | 2026-12-12 | CPU: 14/27, tools 3/3, 7/12 tutor; el servicio de calidad pasó a MiniCPM5-2B y después a Ling |
| Qwen3-0.6B | Probado, no instalado (ia.local) | 2026-12-12 | CPU: 43,3 t/s, 7/27, tools 1/3; rápido pero flojo en contexto largo |
| Qwen2.5-0.5B-Instruct | Probado, no instalado (ia.local) | 2026-12-12 | CPU: 46,6 t/s, 3/12 tutor; LoRA de tutor no mejora (4/12 vs 5/12) |
| Qwen3-1.7B | Probado, no instalado (ia.local) | 2026-12-12 | CPU: 16,2 t/s, 9/27, tools 3/3; descartado frente a Qwen3.5-0.8B |
| LFM2.5-1.2B | Probado, no instalado (ia.local) | 2026-12-12 | CPU: 25,0 t/s, 7/27; 128K en config pero sin ventaja práctica |
| LFM2.5-350M | Descartado (ia.local) | 2026-12-12 | CPU: 53,7 t/s, 5/27; alucina en el resumen |
| Falcon3-1B-Instruct | Descartado (ia.local) | 2026-12-12 | CPU: 20,2 t/s, 1/27, 1/3 tools; 8K de contexto |
| Falcon-H1-0.5B-Instruct | Descartado (ia.local) | 2026-12-12 | CPU: 37,1 t/s, 1/27, 0/3 tools; alucina comandos; requiere llama.cpp nativo |
| Granite-4.0-H-1B | Descartado (ia.local) | 2026-12-12 | CPU: 15,4 t/s, 9/27, tools 3/3; lento y escueto; requiere llama.cpp nativo |
| Gemma-3-1B | Probado, no instalado (ia.local) | 2026-12-12 | CPU: 22,8 t/s, 10/27, 0/3 tools; resumen correcto sin números |
| Ternary-Bonsai-2-2B | Descartado (ia.local) | 2026-11-18 | CPU: 23,9 t/s, 16/32, tools 14/15 simulados; no fiable en Hermes |
| K2-Horizon-MoVA-36B-A4B | Descartado | 2026-10-30 | 24K útiles a ~4 t/s, 20,82 GiB; inviable en 8+32 GB |
| K2-Horizon-7B | Purgado | 2026-11-01 | Cubierto por Bonsai 27B (64K, ~36 t/s); receta conservada |
| K2-Horizon-3.7B (4B) | Probado, no instalado | 2026-10-08 | Denso con KV cara; 16K útiles y tools |
| Qwen3.5-9B | Descartado | 2026-10-11 | ~3-7 t/s; K2 3.7B y Qwen3.6 lo superan |
| Qwen3.5-4B | Probado, no instalado | 2026-09-12 | 32K útiles; su rol lo cubren Qwen3.6 y Qwen4 |
| MiniCPM5-2B | Probado, no instalado; rollback en ia.local | 2026-12-12 | 64K KV-Q4 y recall 3/3 @47K; 16/27 y 10/12 tutor (13,0 t/s); reemplazado por Ling en `llama-advanced`; generación 11,0/45 vs 22,5/45 |
| G9v3-3B | Descartado | 2026-10-11 | Sin tool-calling; Ling cubre el QA de documento largo |
| NeoHorse-1-4B | Descartado | 2026-10-11 | Clon funcional de Qwen3.5-4B sin nicho propio |
| LFM2.5-2.6B | Probado, no instalado | 2026-08-06 | Sustituido por LFM3-1.7B (más rápido, 131K, tools) |
| Spark-X2.5-4B | Descartado | 2026-09-15 | Dominado por Spark-X2.5-1.7B; el X2.6 lo sustituye |
| Spark-X2.5-1.7B | Probado, no instalado | 2026-09-09 | Fue agente diario; hoy LFM3-1.7B y Ling cubren ese hueco |
| Granite-4.2-3B | Probado, no instalado | 2026-08-26 | Buen 3B, pero sin nicho frente a MiniCPM5 |
| Granite-4.2-8B | Descartado | 2026-09-13 | KV cara: 16K a ~2 t/s, 24K a ~1 t/s |
| Gemma-4-E2B | Probado, no instalado | 2026-09-12 | 64K full-GPU y ~35 t/s; su nicho lo cubre Gemma-4-E4B |
| Gemma-3n-E2B | Descartado | 2026-09-15 | Sin tools; contexto útil real 17-20K |
| MiniCPM-V-4.7-1B | Probado, no instalado | 2026-10-14 | Visión 1B; se sirve como dos perfiles (visión / tools) |
| Ternary-Bonsai-2-4B | Probado, no instalado | 2026-10-16 | La familia se conserva en el 27B PTQ1_0 |
| Ternary-Bonsai-2-9B | Probado, no instalado | 2026-10-16 | La familia se conserva en el 27B PTQ1_0 |
| LFM2.5-8B-A1B | Descartado | 2026-09-15 | Recall 0/3 @61K; Ling lo domina en contexto largo |
| Llama-3.1-Nemotron-Nano-4B | Descartado | 2026-09-12 | Sin tools en llama.cpp y solo 12-13K útiles |
| NVIDIA-Nemotron-3-Nano-4B | Retirado como alternativa | 2026-09-13 | 20K útiles y tools; dominado por LFM2.5-2.6B y Gemma-4-E2B |
| SmolLM3-3B | Descartado sin descargar | 2026-09-15 | Sin índice AA y cubierto por MiniCPM5-2B |

## Candidatos pendientes

Modelos del catálogo de ia-lab que aún no se han descargado o probado. No tienen ficha propia todavía; se resumen aquí con su índice AA cuando existe.

| Modelo | AA Progress v1 | Por qué interesa | Estado |
|---|---:|---|---|
| [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) | 298,4 (xhigh) / 286,4 (medium) / 280 (low) / 256 (non) | Denso híbrido 27B, 262K, visión y MTP drafter; base del Ternary-Bonsai-2-27B. UD-Q4_K_M 15,3 GiB; techo local, pero lento en 8 GB | Candidato pendiente |
| [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) | — (217 / 205 en v5.0.1) | MoE 21B/3,6B, 128K, MXFP4 11,28 GiB; harmony obligatorio. No cabe en 8 GB, expertos en RAM | Pendiente de probar |
| [Nemotron 3.5 Bolt E4B 4GB](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB) | — (sin puntuación) | Post-entreno de Gemma-4-E4B, 8B/4B, 64K, Q4_K_M 6,18 GiB y drafter DFlash oficial | Pendiente de probar |
| [Dory1.0-4B](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-GGUF) | — (estimación NVIDIA 13,8/17,7/18,4 en v4.3.2) | 4B looped con 256K, Q5_K_M 3,67 GB; bloqueado por soporte de llama.cpp | Bloqueado |

Los modelos descargados y probados desde la revisión de noviembre (Groot, Inkling, MiniCPM5-15B, Nanbeige, LFM3-Looped, Unlimited-SVG, Cascade-3 y la tanda de `ia.local`) ya tienen ficha y veredicto; tras la limpieza del 2026-12-23, en el portátil principal se conservan Qwen4-35B-A3B (con la variante Swift en pruebas), Cascade-3-30B-A3B, Ling-3.0-tiny, LFM3-1.7B, Gemma-4-E4B, MiniCPM5-1B y Unlimited-SVG. Qwen3.6 y Spark-X2.6 se retiraron para liberar espacio y pueden volver a descargarse.
