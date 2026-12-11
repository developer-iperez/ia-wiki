---
title: Modelos LLM open source
description: "Comparativa de 35 modelos LLM open source para ejecución local, ordenada por el Progress Index de Artificial Analysis, con benchmarks y configuración recomendada."
---

Resúmenes de modelos LLM open source pensados para ejecución local (plantilla: `content/templates/modelo-llm.md`). El catálogo incluye modelos instalados, probados pero no instalados y descartados; el estado de cada uno se resume en la sección [Estado en ia-lab](#estado-en-ia-lab-2026-12-09).

La tabla está ordenada por el **Progress Index v1 de Artificial Analysis** (consultado el 2026-12-09), de mayor a menor. Los modelos sin entrada en AA van al final, en orden alfabético. Los valores se refrescan con la tabla pública de AA/BenchLeader; las fichas conservan la fecha de su propia consulta y los valores históricos del Intelligence Index v4.3.2.

## Últimas pruebas en ia-lab (noviembre-diciembre 2026)

| Modelo | Fecha | Resultado clave | Veredicto |
|---|---|---|---|
| <a href="./qwen4-35b-a3b">Qwen4-35B-A3B</a> | 2026-12-04 / 09 | 39,3 t/s a 129K con KV Q8; MTP 44-49 t/s; Hermes a 127.770 tokens | **Instalado, nuevo techo** |
| <a href="./qwen3.6-35b-a3b">Qwen3.6-35B-A3B</a> | 2026-12-07 | Referencia de 128K: 29,0 t/s; 63/64 de contenido; 292,6 s en frío | Instalado, referencia |
| <a href="./gemma-4-26b-a4b">Gemma-4-26B-A4B QAT</a> | 2026-11-11 / 12-04 | MTP: 59 t/s corto y 48,8 @12K con 842 MiB | Retirado por espacio |
| <a href="./groot-19b-a3b">Groot-19B-A3B</a> | 2026-12-03 | 56/64 directas; 52,4 t/s @8K; 34,9 @128K; 14,3 @256K | Retirado por espacio |
| <a href="./inkling-2-mini">Inkling 2 Mini</a> | 2026-11-26 / 29 | 16,4 t/s @8K; AA 20 | Retirado por velocidad |
| <a href="./minicpm5-15b-a2.5b">MiniCPM5-15B-A2.5B</a> | 2026-12-08 | 88,9 t/s corto; 35,1 @128K; AA 11 | Retirado frente a Qwen4 |
| <a href="./nanbeige4.3-3b">Nanbeige4.3-3B</a> | 2026-12-09 | 44,7 t/s corto; 14/16 thinking; 10/10 tools; KV ~176 KiB/token | Retirado por KV |
| <a href="./spark-x2.6-4b">Spark-X2.6-4B</a> | 2026-11-24 | 80,4 t/s corto; 30,7 @111K; recall 3/3 @117K | Instalado, 4B de referencia |
| <a href="./lfm3-1.7b">LFM3-1.7B-Looped</a> | 2026-12-09 | −12 % de velocidad; sin mejora de calidad; recall 0/3 @129K | Descartado |
| <a href="./ternary-bonsai-2-27b">Ternary-Bonsai-2-27B</a> | 2026-12-08 | El build `7c02357` rechaza el GGUF 143; sin fork compatible | Retirado |

Detalle completo en las fichas de cada modelo y en los informes de [ia-lab](https://github.com/developer-iperez/ia-lab/tree/main/results/agents).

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
- [[models/nvidia-nemotron3-nano-4b|NVIDIA-Nemotron-3-Nano-4B]]
- [[models/lfm2.5-2.6b|LFM2.5-2.6B]]
- [[models/minicpm5-1b|MiniCPM5-1B]]
- [[models/lfm2.5-8b-a1b|LFM2.5-8B-A1B]]
- [[models/gemma-4-e2b|Gemma-4-E2B]]
- [[models/gemma-3n-e2b|Gemma-3n-E2B]]
- [[models/groot-19b-a3b|Groot-19B-A3B]]
- [[models/minicpm-v-4.7-1b|MiniCPM-V-4.7-1B]]
- [[models/neohorse-1-4b|NeoHorse-1-4B]]
- [[models/smollm3-3b|SmolLM3-3B]]
- [[models/spark-x2.5-1.7b|Spark-X2.5-1.7B]]
- [[models/spark-x2.5-4b|Spark-X2.5-4B]]
- [[models/spark-x2.6-4b|Spark-X2.6-4B]]
- [[models/ternary-bonsai-2-27b|Ternary-Bonsai-2-27B]]
- [[models/ternary-bonsai-2-4b|Ternary-Bonsai-2-4B]]
- [[models/ternary-bonsai-2-9b|Ternary-Bonsai-2-9B]]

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
| <a href="./gemma-4-e4b">Gemma-4-E4B</a> | 4,5B efectivos (8B total) | 128K | densa híbrida local+global, PLE | 187,3 | multimodal compacto, código, agentes | texto+imagen+vídeo+audio | Apache 2.0 |
| <a href="./llama-3.1-nemotron-nano-4b">Llama-3.1-Nemotron-Nano-4B</a> | 4,5B denso | 128K | Llama GQA (32 capas) | 183* | razonamiento, RAG, tool calling | solo texto | NVIDIA Open Model License |
| <a href="./nvidia-nemotron3-nano-4b">NVIDIA-Nemotron-3-Nano-4B</a> | 3,97B | 262K | híbrida Mamba-2 + 4 atención | 177,1 | retrieval en ventana corta, edge | solo texto | NVIDIA Nemotron Open Model License |
| <a href="./lfm2.5-2.6b">LFM2.5-2.6B</a> | 2,69B denso | 128K | híbrida convolución + GQA | 172,2 | agentes/herramientas on-device, eficiencia | solo texto | LFM Open License 1.0 |
| <a href="./minicpm5-1b">MiniCPM5-1B</a> | ~1,08B denso | 128K | Llama GQA (24 capas) | 168,7 | velocidad máxima, agentes simples | solo texto | Apache 2.0 |
| <a href="./lfm2.5-8b-a1b">LFM2.5-8B-A1B</a> | 8,3B MoE (1,5B activos) | 128K | híbrida conv + GQA (24 capas) | 168,6 | agentes/tool use, multilingüe | solo texto | LFM Open License 1.0 |
| <a href="./gemma-4-e2b">Gemma-4-E2B</a> | 2,3B efectivos (5,1B total) | 128K | densa híbrida local+global, PLE | 165,6 | on-device/móvil, multimodal ligero | texto+imagen+vídeo+audio | Apache 2.0 |
| <a href="./gemma-3n-e2b">Gemma-3n-E2B</a> | 6B brutos (2,3B efectivos) | 32K | MatFormer/PLE | 127,3 | multimodal on-device | texto+imagen+vídeo+audio | Gemma |
| <a href="./groot-19b-a3b">Groot-19B-A3B</a> | 19B MoE (3B activos) | 256K (~1M vía YaRN) | híbrida 30 lineales + 10 atención; MoE 128 (8+1) | — | agentes/código con ventana 256K | texto+imagen | Apache 2.0 |
| <a href="./minicpm-v-4.7-1b">MiniCPM-V-4.7-1B</a> | ~1,3B denso | no documentado | multimodal (visión + texto) | — | visión y texto en GPU modesta | texto+imagen+vídeo | Apache 2.0 |
| <a href="./neohorse-1-4b">NeoHorse-1-4B</a> | ~4B denso | 256K | Qwen3.5-4B post-entrenado | — | agentes, tool use | solo texto | Apache 2.0 |
| <a href="./smollm3-3b">SmolLM3-3B</a> | 3B denso | 64K (128K vía YaRN) | GQA + NoPE (36 capas) | — | razonamiento dual, tool calling | solo texto | Apache 2.0 |
| <a href="./spark-x2.5-1.7b">Spark-X2.5-1.7B</a> | 1,7B denso | 1M | híbrida full + SWA (1:3) | — | instrucciones, eficiencia on-device | solo texto | Apache 2.0 |
| <a href="./spark-x2.5-4b">Spark-X2.5-4B</a> | 4B denso | 1M | híbrida full + SWA (1:3) | — | agentes, código, matemáticas | solo texto | Apache 2.0 |
| <a href="./spark-x2.6-4b">Spark-X2.6-4B</a> | 4,11B denso | 1M | híbrida full + SWA (1:3), 36 capas | — | agentes, tool use, código, 1M | solo texto | Apache 2.0 |
| <a href="./ternary-bonsai-2-27b">Ternary-Bonsai-2-27B</a> | ~27,36B denso (ternario PTQ1_0) | 262K | híbrida lineal + completa (~75/25) | — | agente/código de gama alta en 8 GB | texto+imagen | Apache 2.0 |
| <a href="./ternary-bonsai-2-4b">Ternary-Bonsai-2-4B</a> | ~4,2B denso (ternario Q2_0) | 256K | híbrida lineal + completa (3:1) | — | ventana grande en GPU modesta | texto+imagen | Apache 2.0 |
| <a href="./ternary-bonsai-2-9b">Ternary-Bonsai-2-9B</a> | ~9B denso (ternario Q2_0) | 256K | híbrida lineal + completa (3:1) | — | 9B entero en 8 GB de VRAM | texto+imagen | Apache 2.0 |

**Índice AA** = [Artificial Analysis](https://artificialanalysis.ai/) **Progress Index v1**, consultado el 2026-12-09 en la tabla pública de AA/BenchLeader. Es una escala estable basada en teoría de respuesta al ítem y **no es comparable** con el Intelligence Index v4.3.2 ni con el v5.0.2. `—` = sin entrada en AA; `*` = sin entrada actual, se conserva el último valor consultado (2026-11-11). Los valores pueden moverse ligeramente cuando AA añade modelos nuevos; las fichas indican la fecha de su propia consulta.

## Estado en ia-lab (2026-12-09)

Inventario y veredictos de `ia-lab/MODELS.md`. Las velocidades son las medidas en la RTX 5060 Laptop 8 GB + 32 GB de RAM.

| Modelo | Estado | Fecha | Notas |
|---|---|---|---|
| Qwen4-35B-A3B | **Instalado, recomendado (techo)** | 2026-12-09 | IQ4_XS 32 GB; 128K KV Q8 a 39,3 t/s; MTP 44-49; Hermes a 127.770 tokens |
| Qwen3.6-35B-A3B | Instalado, referencia | 2026-12-09 | 128K a 29-36 t/s; 63/64 de contenido; Qwen4 lo supera en velocidad e índice |
| Spark-X2.6-4B | Instalado, mantener | 2026-11-24 | Q4 3,30 GiB; 131K KV Q8 con recall 3/3; 30,7 t/s @111K |
| Ling-3.0-tiny | **Instalado, recomendado** | 2026-10-27 | 131K reales, recall 3/3 @79K, ~95-100 t/s, tools |
| LFM3-1.7B | **Instalado, recomendado** | 2026-10-28 | 1 GB, 131K, ~186 t/s corto / ~90 @100K, tools; Looped descartado |
| Gemma-4-E4B | Instalado, mantener | 2026-10-27 | 131K full-GPU, ~54-56 t/s; MTP 121 t/s corto |
| MiniCPM5-1B | Instalado, mantener | 2026-09-04 | 1 GB, ~80 t/s, tools; velocidad máxima y agentes simples |
| Groot-19B-A3B | Retirado (no descartado) | 2026-12-04 | 56/64; 52,4 t/s @8K; 34,9 @128K; 14,3 @256K |
| Gemma-4-26B-A4B | Retirado (no descartado) | 2026-12-04 | QAT con MTP: 48,8 t/s @12K; borrado para liberar espacio |
| Inkling-2-Mini | Retirado (no descartado) | 2026-12-04 | 16,4 t/s @8K; AA 20; calidad alta pero inviable por velocidad en 8 GB |
| MiniCPM5-15B-A2.5B | Retirado | 2026-12-08 | 35,1 t/s @128K y 447 MiB; AA 11 frente a Qwen4 18 |
| Nanbeige4.3-3B | Retirado | 2026-12-09 | 44,7 t/s corto; 14/16 thinking; 10/10 tools; KV ~176 KiB/token |
| Ternary-Bonsai-2-27B | Retirado (incompatible) | 2026-12-08 | El build `7c02357` rechaza el GGUF 143; sin fork PrismML |
| LFM3-1.7B-Looped | Descartado | 2026-12-09 | −12 % de velocidad, sin mejora de calidad; es Base |
| K2-Horizon-MoVA-36B-A4B | Descartado | 2026-10-30 | 24K útiles a ~4 t/s, 20,82 GiB; inviable en 8+32 GB |
| K2-Horizon-7B | Purgado | 2026-11-01 | Cubierto por Bonsai 27B (64K, ~36 t/s); receta conservada |
| K2-Horizon-3.7B (4B) | Probado, no instalado | 2026-10-08 | Denso con KV cara; 16K útiles y tools |
| Qwen3.5-9B | Descartado | 2026-10-11 | ~3-7 t/s; K2 3.7B y Qwen3.6 lo superan |
| Qwen3.5-4B | Probado, no instalado | 2026-09-12 | 32K útiles; su rol lo cubren Qwen3.6 y Qwen4 |
| MiniCPM5-2B | Probado, no instalado | 2026-09-09 | 64K KV-Q4 y recall 3/3 @47K; se conserva el 1B por velocidad |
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

Los modelos descargados y probados desde la revisión de noviembre (Groot, Inkling, MiniCPM5-15B, Nanbeige, LFM3-Looped) ya tienen ficha y veredicto; ninguno se conserva en disco salvo Qwen4 y Spark-X2.6.
