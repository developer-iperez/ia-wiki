---
title: Cascade-3-30B-A3B
description: "Modelo MoE de NVIDIA (Nemotron-Labs) publicado el 18 de diciembre de 2026 en nvidia/Nemotron-Labs-Cascade-3-30B-A3B: híbrido Mamba-2/MoE/atención, 31,58B totales y ~3B activos, para coding agéntico."
tags:
  - modelos
  - moe
  - solo-texto
  - contexto-largo
  - instalado
---

Modelo MoE de [NVIDIA](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B) (línea Nemotron-Labs), publicado el 18 de diciembre de 2026 en [nvidia/Nemotron-Labs-Cascade-3-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B) bajo la licencia OpenMDW-1.1. Está post-entrenado sobre NVIDIA-Nemotron-3-Nano-30B-A3B-Base con RL en cascada, MOPD y cerca de un millón de entornos de coding agéntico; con 31,58B totales, ~3B activos y 1M de contexto nativo, apunta a agentes de código y terminal en una GPU de consumo más RAM de sistema.

> [!abstract] De un vistazo
> **Parámetros:** 31,58B MoE (~3B activos; 128 expertos enrutados, top-6 + 1 compartido)
> **Contexto:** 1.048.576 tokens (1M)
> **Modalidad:** solo texto
> **Licencia:** OpenMDW-1.1

> **Estado en ia-lab (2026-12-23):** instalado en `/datos2/ia/llama.cpp/models/Nemotron-Labs-Cascade-3-30B-A3B/` (LayerFit-IQ4_NL, 16,74 GiB) como **alternativa de texto para coding en llama.cpp con thinking activado**; no sustituye al Qwen4 IQ3_XXS de Strata (2× más rápido en decode y 3,5× en prefill). Perfil recomendado: 128K FP16, expertos en CPU, lote 4.096 y caché MoE 2.048 MiB (1.407 t/s de prefill, 55 t/s y 1.244 MiB libres). El borrador DFlash2 comunitario se descartó el 23-dic.

## Highlights

- **Arquitectura híbrida `nemotron_h_moe`**: 52 capas = 23 Mamba-2 + 23 MoE + 6 de atención NoPE; hidden 2.688, GQA 32Q/2KV, vocabulario 131.072.
- **MoE de 128 expertos**: top-6 enrutados + 1 compartido por token, 31.577.937.344 parámetros totales y ~3B activos.
- **1M de contexto nativo** (1.048.576 tokens) y **solo texto**; sin capa MTP en el GGUF (el repo no publica drafter).
- **Post-entrenamiento agéntico**: RL en cascada + destilación on-policy multi-dominio (MOPD) sobre ~1M entornos de SWE, terminal, frontend, ciberseguridad y 3D. NVIDIA reporta SWE-bench Verified 75,7, Terminal-Bench 2.1 85,3, SWE-bench Pro v2 Hard 79,2, NL2Repo 55,6 y CyberGym 74,5.
- **Tool calling dependiente del thinking**: con thinking activado pasa 4/4 sondas; sin él emite un formato DSML que llama.cpp no entrega como `tool_calls` (1/4) y recorta códigos largos.
- **Cuantización**: los anchos de fila de esta arquitectura (1856/2688/3712) no son múltiplos de 256, así que `Q4_K_M` sube a 24,5 GB; la LayerFit-IQ4_NL de `netprojects` (17,98 GB) usa imatrix + redondeo por capas y sí encaja en 8 GB con expertos en CPU.

## Detalle técnico

| | |
|---|---|
| Capas | 52: 23 Mamba-2 + 23 MoE (128 expertos, top-6 + 1 compartido) + 6 de atención NoPE |
| Contexto extendido | no aplica; el nativo ya es 1M |
| Frameworks de inferencia | llama.cpp `v1.2.0` (`nemotron_h_moe`; también master 19-dic), Transformers (`NemotronHForCausalLM`) |

## Resumen esquemático de benchmarks

Valores del vendor (NVIDIA) frente a modelos de su clase; las columnas de los rivales proceden de sus propias model cards (no es un banco homogéneo y los harness de agente difieren). Escala 0–100:

| Benchmark | Cascade-3 | Qwen4-35B-A3B | Inkling 2 Mini | Qwen3.6-35B-A3B |
|---|---:|---:|---:|---:|
| DeepSWE v1.1 | 55,4 | **61,8** | 48,2 | — |
| SWE-bench Verified | 75,7 | — | **79,2** | 73,4 |
| SWE-bench Pro v2 Hard | 79,2 | — | 77,9 | — |
| Terminal-Bench 2.1 | 85,3 | **85,7** | 71,6 | 44,9 |
| Terminal-Bench 4.1 | 18,5 | **21,2** | — | 0 |
| NL2Repo | **55,6** | 51,7 | — | 29,4 |
| AIME 2026 | **93,8** | — | — | 92,7 |
| GPQA Diamond | 84,8 | — | — | **86,0** |
| HLE (sin herramientas) | 15,4 | — | — | **21,4** |

Lectura rápida: NVIDIA lo orienta a coding agéntico y terminal, donde compite de tú a tú con Qwen4 y destaca en NL2Repo; en conocimiento y razonamiento general queda por detrás (HLE 15,4 frente a 21,4 de Qwen3.6). No hay entrada en Artificial Analysis (consultado el 2026-12-23; la página del modelo no existía el 19-dic), así que el índice no es comparable con el Progress Index v1 de la tabla de la wiki.

## Pruebas locales en ia-lab

Equipo: RTX 5060 Laptop 8 GB, 30 GiB RAM, llama.cpp `v1.2.0` (`7b923e60`) y GGUF `Nemotron-Labs-Cascade-3-30B-A3B-LayerFit-IQ4_NL.gguf` (16,74 GiB, SHA-256 verificado); KV f16, expertos en CPU (`-cmoe --moe-cache-cpu-share 0.9`), 8 hilos, un slot, muestreo de la ficha (`temp 1.0, top_p 0.95, top_k 0, min_p 0`). Carga en 2,3 s.

### Velocidad y ajuste de caché (2026-12-20 / 22)

El 20-dic, con caché MoE de 3.840 MiB y lote 1.024, midió 673 / 772 / 641 t/s de prefill y **56,5 / 60,2 / 47,8 t/s** de decode (59,5 / 59,6 / 50,3 con prefijo cacheado) a 7,6K / 32K / 128K, con recall 3/3 y 893 MiB libres. El barrido de caché (3072/3584/3840/4096) eligió 3840; el 22-dic se ajustó a lote 4.096 y caché 2.048 MiB:

| Perfil (128K salvo indicación) | Tokens | Prefill t/s | Decode frío / cacheado | VRAM libre mín. | Recall |
|---|---:|---:|---:|---:|---:|
| Anterior: caché 3840, lote 1024 | 128.503 | 735 | 59,0 / 58,1 | 882 MiB | 3/3 |
| 128K, caché 2560, lote 4096 | 128.503 | 1.411 | 56,7 / 58,2 | 736 MiB | 3/3 |
| **128K, caché 2048, lote 4096 (defecto)** | 128.503 | **1.407** | **55,2 / 55,6** | **1.244 MiB** | **3/3** |
| 256K FP16, caché 1536, lote 4096 | 252.043 | 1.080 | 50,5 / 50,9 | **32 MiB (no usar)** | 3/3 |
| **256K FP16, caché 512, lote 4096** | 252.043 | 1.068 | **47,1 / 47,1** | **1.054 MiB** | **3/3** |
| 192K FP16, caché 1536, lote 4096 | 191.986 | 1.235 | 51,6 / 53,1 | 886 MiB | 3/3 |

- A 24K, el barrido dejó 1.660 t/s de prefill y 61,3 / 66,7 t/s con 1.398 MiB con la caché de 2048; con 1.024/8.192 se llega a 1.984 / 61,2 / 70,1 con 722 MiB.
- **Lote 8.192 a 128K**: con caché 2.048 no arranca (`cudaMalloc` pide 3.579 MiB de buffers); con caché 512 sí: prefill 1.658 t/s, 55,7 / 56,0 t/s, 930 MiB libres y 90,1 s de pared frente a 103,2 s. Queda como candidato sin cambiar el defecto.
- **Sesión larga multivuelta (128K, perfil nuevo)**: 10 turnos, prompt final 101.053 tokens, recall 3/3, 132,8 s totales, mínimo 1.402 MiB de VRAM y sin errores.
- **Agent-real con el perfil nuevo**: PASS 5/5, 245,0 s y 38 pasos (9.315 tokens generados) frente a 103,2 s y 17 pasos del perfil anterior; la diferencia es de comportamiento/tokens (probe 55 vs 58 t/s), no de velocidad por token.

### Calidad y herramientas

- **Batería de 64 casos directos (sin thinking)**: nuevo perfil **46/64 estrictas y 53/64 de contenido** frente a 47/64 y 54/64 del anterior; la diferencia es `logic2/42`, inestable en ambos (7/40 con 40 semillas). Falla 2 claves JSON traducidas al inglés, 2 veces «7 por 8» y varios casos de formato.
- **Tool calling**: 4/4 con thinking; sin thinking solo 1/4 (formato DSML no reconocido por llama.cpp). Usar `enable_thinking: true`.
- **Agent-real (OpenCode + taskman, thinking activado)**: PASS 5/5 sin tocar `tests/` en **103,2 s** con el perfil 3840 (17 herramientas) y PASS en **245,0 s** con el perfil nuevo; Qwen4 UD-IQ4_XS en llama.cpp tarda 155,5 s y Qwen4 IQ3_XXS en Strata 39,0 s. Cascade queda 1,5× por delante de Qwen4 IQ4 en llama.cpp, pero 2,6× por detrás de Strata.
- **DFlash2 comunitario (23-dic): descartado**. Con `LeVraiCNL/...-DFlash2-GGUF` Q4_K_M, `--spec-draft-n-ubatch 512`, caché 1024 y `p-min 0,6` rinde −25 % en prosa, −18 % en código, −10 % en código con thinking y +8 % en problemas con thinking; a 128K baja la lectura de 1.407 a 1.170 t/s, la generación queda 54,2 / 58,5 t/s y deja 866 MiB. Causas: borrador entrenado solo con thinking, aviso de caché MoE prestada y caché reducida a la mitad. Se borraron los GGUF del borrador.

## Configuración recomendada

| Perfil | Contexto / KV | Caché MoE / lote | Prefill / decode @128K | VRAM libre |
|---|---|---|---|---:|
| **128K FP16 (defecto)** | 128K / f16 | 2.048 MiB / 4.096 | 1.407 t/s · 55,2 / 55,6 t/s | 1.244 MiB |
| 192K FP16 | 192K / f16 | 1.536 MiB / 4.096 | 1.235 t/s · 51,6 / 53,1 t/s | 886 MiB |
| 256K FP16 | 256K / f16 | 512 MiB / 4.096 | 1.068 t/s · 47,1 / 47,1 t/s | 1.054 MiB |

- **Sampling**: `temperature=1.0`, `top_p=0.95`, `top_k=0`, `min_p=0`. Activar thinking (`enable_thinking: true`) para herramientas y respuestas fiables; sin él recorta códigos largos.
- **Contexto**: 128K es el perfil diario; 192K y 256K exigen bajar la caché MoE y dejan 886–1.054 MiB. No probado a 1M; en 8 GB el límite práctico es la RAM/KV.
- **Tool calling**: con thinking pasa 4/4; para MCP/agentes usar siempre thinking y `max_tokens` generoso.

```bash
# Perfil recomendado de 128K (llama.cpp v1.2.0)
llama-server \
  -m /datos2/ia/llama.cpp/models/Nemotron-Labs-Cascade-3-30B-A3B/Nemotron-Labs-Cascade-3-30B-A3B-LayerFit-IQ4_NL.gguf \
  --temp 1.0 --top-p 0.95 --top-k 0 --min-p 0 \
  -c 131072 -ctk f16 -ctv f16 -ngl 99 -t 8 \
  -b 4096 -ub 4096 -cmoe --moe-cache-mib 2048 --moe-cache-cpu-share 0.9 \
  -fa on -fit off --load-mode mmap --lazy-mode on --no-context-shift \
  --jinja --parallel 1 --port 8080

# Variante 192K: -c 196608 --moe-cache-mib 1536 (mismo resto)
# Variante 256K: -c 262144 --moe-cache-mib 512 (mismo resto)
```

Notas: `Q4_K_M` no encaja bien (24,5 GB) por los anchos de fila; usar la LayerFit-IQ4_NL. El modelo no trae MTP ni drafter oficial; el DFlash2 comunitario no compensa. Está integrado en `scripts/model-params.sh` (perfil y variantes del menú). Strata todavía no lo soporta (issue abierto #10314).

Sources:
- [nvidia/Nemotron-Labs-Cascade-3-30B-A3B en Hugging Face](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B)
- [netprojects/Nemotron-Labs-Cascade-3-30B-A3B-GGUF](https://huggingface.co/netprojects/Nemotron-Labs-Cascade-3-30B-A3B-GGUF)
- [Prueba inicial de Cascade-3 en ia-lab](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/nemotron-cascade3-20261220/INFORME.md)
- [Ajuste de caché y lote en ia-lab](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/cascade3-ajuste-20261222/INFORME.md)
- [Pruebas pendientes: sesión larga, 192K y lote 8.192](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/cascade3-pendientes-20261222/INFORME.md)
- [A/B del borrador DFlash2 (descartado)](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/cascade3-dflash2-20261223/INFORME.md)
