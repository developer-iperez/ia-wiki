---
title: Qwen4-35B-A3B
description: "Modelo MoE multimodal de la familia Qwen4 (Alibaba / Qwen Team), publicado en Qwen/Qwen4-35B-A3B el 4 de diciembre de 2026. Es el primer peso abierto de la…"
tags:
  - modelos
  - moe
  - multimodal
  - contexto-largo
  - instalado
---

Modelo MoE multimodal de la familia [Qwen4](https://huggingface.co/collections/Qwen/qwen4) (Alibaba / Qwen Team), publicado en [Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) el 4 de diciembre de 2026. Es el primer peso abierto de la generación Qwen4 y reutiliza la arquitectura que Qwen3.8-Flash-Next estrenó como preview: atención lineal Gated DeltaNet combinada con atención dispersa, embeddings de n-gramas por capa y 1M de contexto nativo. Pensado para agentes de largo horizonte, código y cargas multimodales en local con una GPU de consumo más RAM.

> [!abstract] De un vistazo
> **Parámetros:** 35B totales, ~3B activos (MoE, 256 expertos, 8 enrutados + 1 compartido) + ~20,5B PLE + ~2B MTP
> **Contexto:** 1.048.576 tokens (1M)
> **Modalidad:** texto + imagen + vídeo (entrada); salida solo texto
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-17):** instalado y recomendado como techo de calidad local. El perfil diario de 128K en llama.cpp `v1.2.0` ronda 43-45 t/s y las variantes MTP×2 llegan a ~52 t/s; para 128K-192K con agentes, la combinación **Strata + GSQ-RCO-IQ3_XXS** es la recomendada (~99 t/s a 128K y ~94 t/s a 192K, +59 % de decode frente a llama.cpp).

## Highlights

- **Arquitectura híbrida con atención dispersa**: 40 capas en 10 bloques de `3 × (Gated DeltaNet → MoE) + 1 × (Qwen Sparse Attention → MoE)`. Solo las 10 capas QSA guardan KV cache; las 30 lineales mantienen un estado de tamaño fijo. El *indexer* elige hasta 512 bloques de 4 tokens (2.048 tokens) por consulta.
- **MoE de 256 expertos**: 8 enrutados + 1 compartido por token, con ~3B activos sobre 35B totales. Añade ~20,5B de embeddings de n-gramas (PLE) en la capa 2 y una capa MTP de ~2B.
- **1M de contexto nativo** (1.048.576 tokens) con un cache mucho menor que un transformer denso equivalente; en llama.cpp el presupuesto práctico del portátil son 128K/256K según el perfil.
- **Multimodal**: texto, imagen y vídeo de entrada; salida solo texto. Niveles de razonamiento `off`, `low`, `high` (por defecto) y `xhigh` mediante `reasoning_effort`.
- **MTP integrado**: una capa de multi-token prediction entrenada en varios pasos, con hasta tres propuestas por paso; en local acelera la decodificación a ventana casi llena.

## Detalle técnico

| | |
|---|---|
| Capas | 40: 30 Gated DeltaNet + 10 Qwen Sparse Attention, cada una seguida de MoE; 4 streams residuales con *gated residual* |
| Contexto extendido | no aplica; el nativo ya es 1M |
| Frameworks de inferencia | Transformers, vLLM, SGLang, TokenSpeed, llama.cpp, Ollama, Unsloth, MLX-VLM, LiteRT-LM |

## Resumen esquemático de benchmarks

Valores independientes de Artificial Analysis (Intelligence Index v5.0.2) y del vendor. La tabla mezcla evaluaciones de AA con cifras de la model card; no son directamente comparables entre sí:

| Benchmark | Qwen4-35B-A3B | Referencia |
|---|---:|---|
| AA Intelligence Index v5.0.2 | **25** (xhigh) | Qwen3.6-35B-A3B: N/A en v5; 18 en v4.3.2 |
| AA Progress Index v1 | **305,1** | Qwen3.6-35B-A3B: 260,3 |
| AA-Briefcase v1.1 (Elo) | 1.485 | — |
| AutomationBench-AA | 57,9 % | — |
| Terminal-Bench 4.1 | 21,2 % | — |
| FrontierCode-AA 2.0 | 16,1 % | — |
| HLE-Diamond | 11,1 % | — |
| MMMU-Pro | 76 % | — |
| AA-Omniscience (accuracy / no alucinación) | 18,9 % / 79,6 % | — |

Lectura rápida: Qwen4 es el modelo open source más inteligente del catálogo local según AA (25 en el índice v5.0.2 y 305,1 en Progress v1), por delante de Inkling 2 Mini (20 / 299,7) y Nanbeige4.3-3B (15 / 281,4). Su punto fuerte son los agentes de largo horizonte y el contexto de 1M; a cambio es muy verboso (205k tokens de salida por tarea en AA) y más lento por tarea que la mediana de su clase.

### Artificial Analysis

- **AA Intelligence Index v5.0.2: 25** (xhigh), consultado el 2026-12-09.
- **AA Progress Index v1: 305,1**, la misma escala que usan las fichas de esta wiki.
- **Histórico:** Intelligence Index v4.3.2 = 18, el valor que cita ia-lab en las comparativas de diciembre; no es comparable con v5.

## Pruebas locales en ia-lab

Equipo: RTX 5060 Laptop de 8 GB, 30 GB de RAM y llama.cpp con CUDA 12.8. Se probaron dos cuantizaciones de Unsloth: `UD-IQ4_XS` (32,0 GB, elegida) y `UD-Q4_K_XL` (36,2 GB). Ambas comparten el mismo engram `IQ4_NL` de 11,5 GB y se sirven con `--load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU`.

Calidad con la batería de 27 casos directos y 8 de razonamiento (semillas 42 y 137):

| Cuantización | Directo estricto | Directo contenido | Herramientas | Razonamiento `low` |
|---|---:|---:|---:|---:|
| **UD-IQ4_XS** | **32/54** | **38/54** | **6/6** | **13/16** |
| UD-Q4_K_XL | 31/54 | 37/54 | 6/6 | 13/16 |

Velocidad con 4.096 tokens de entrada y 96 de salida, contexto 8.192 y KV FP16:

| Perfil | Entrada t/s | Generación t/s | VRAM libre mín. |
|---|---:|---:|---:|
| IQ4_XS, expertos en CPU | 234,5 | 38,2 | 5.016 MiB |
| Q4_K_XL, expertos en CPU | 157,8 | 33,4 | 4.646 MiB |
| IQ4_XS, caché MoE 2.048 MiB | 261,1 | 44,9 | 2.962 MiB |
| IQ4_XS, 30 capas MoE en CPU, lote 2.048, ub 512 | **424,0** | 40,5 | 792 MiB |
| IQ4_XS, caché MoE 3.072 MiB + MTP×2 | 357,6 | **51,0** | 1.406 MiB |

Perfil diario de 32K (KV FP16, caché MoE 2.560 MiB, 8 hilos, un slot):

| Propuestas MTP | Entrada t/s | Generación t/s | Tiempo total | VRAM libre mín. |
|---:|---:|---:|---:|---:|
| 0 | 389,4 | 45,6 | **12,60 s** | **1.770 MiB** |
| 1 | 353,7 | 53,7 | 13,35 s | 1.262 MiB |
| 2 | 357,2 | 53,5 | 13,25 s | 1.260 MiB |
| 3 | 360,8 | 46,0 | 13,42 s | 1.260 MiB |

A 128K, el perfil FP16 con caché MoE de 512 MiB dio **630,9 t/s de prefill y 36,2 t/s de generación** con 928 MiB libres, frente a 461,8 / 29,0 del Qwen3.6 de referencia; la petición fría de 129.024 tokens bajó de 292,6 a 215,1 s. Con el master `7c02357` y KV Q8 el perfil mejora a **669 t/s de prefill, 39,3 t/s de generación y 1.059 MiB libres**.

El MTP actualizado a 129.024 tokens dio 44,6 / 42,9 / 49,0 t/s (frío / prefijo / recall) con microbatch 1.024 y 462 MiB libres, o 43,0 / 44,7 / 45,3 con microbatch 512 y 1.142 MiB. La recuperación fue 3/3 en todas las pasadas. Con 262.144 de ventana y 38 capas MoE en CPU se recuperaron 3/3 claves a **258.048 tokens** a 29,8 t/s.

En Hermes, el preset `qwen4-mtp` completó una tarea real con **127.770 tokens de prompt** (97,5 % de la ventana), 223,8 s de prefill, **83,6 % de aceptación del borrador**, 458 MiB libres y respuesta correcta en 4 min 51 s. Hay que desactivar la compactación de Hermes y usar `--reasoning low`: la plantilla de Qwen4 no admite `medium` y devuelve 400.

### Diciembre 2026: builds nuevos, Strata y DFlash2

**Builds de llama.cpp.** El master `cbd1574` (11-dic) y la release **`v1.2.0`** (`7b923e60`, 17-dic, default actual del sistema) dejan el perfil diario `q8-balanced` (KV Q8, caché MoE 1.536 MiB, expertos en CPU, sin MTP) en torno a **43,6-45,3 t/s** a 129.024 tokens y ~739-786 t/s de prefill. Frente a `cbd1574`, `v1.2.0` mantiene el decode (±1 %) y gana **+458 MiB de VRAM libre** con MTP×2 (740 → 1.198 MiB). Con el build nuevo, MTP×2 y caché MoE 1.536 MiB da **52,3 / 51,5 / 54,4 t/s** (frío / prefijo / recall) con 738 MiB libres. La calidad a 8.047 tokens es **52/64 estrictas y 62/64 de contenido**, sin regresión.

**Strata + GSQ-RCO-IQ3_XXS.** Motor Strata (0.2.29, motor `q4_lite` 0.1.77 y luego 0.1.79/0.1.83) con el pack ISTA-DASLab **GSQ-RCO-IQ3_XXS** (3,25 bpw + PLE Q8) sobre el GGUF de Qwen4. Con `--kv int8`, `--vram-reserve-mib 256`, `--prefill 8192`, `--spec 3` y MTP×3:

| Prueba | llama.cpp UD-IQ4_XS | Strata IQ3_XXS |
|---|---:|---:|
| Decode 128K | 62,5 t/s | **99,2 t/s** (+59 %) |
| Prefill 128K | 2.051 t/s | **2.268 t/s** (+10 %) |
| Decode corto / 32K | ~120 / 106,7 t/s | 112 / 105,4 t/s |
| Calidad (64 casos, contenido) | 63/64 | 62/64 |
| Tool-calling | 4/4 | 4/4 |

El contexto no está limitado por la VRAM: con `--kv-resident 16384` el KV extra va a RAM. A 160K / 192K / 256K marcó **97,7 / 94,0 / 88,5 t/s** con recall 3/3. Perfil recomendado: **192K** para agentes (94 t/s, ~6,2 GiB de RAM disponible) o **128K navegador** (98,2 t/s y 890 MiB de VRAM con `--vram-reserve-mib 768`). El IQ3_XXS es una alternativa que iguala la calidad del Q4 dentro del ruido y multiplica la velocidad a ventana completa; el UD-IQ3_S de llama.cpp se retiró el 12-dic para liberar 28 GiB. El detalle está en `results/agents/strata-qwen4-iq3xxs-20261212/INFORME.md`.

**DFlash2 a 192K.** El pack DFlash2 de Strata mejora a 192K un **+14,8 %** con prefijo cacheado (110,2 vs 96,0 t/s) y deja +108 MiB, pero a 128K pierde un 17-23 % (85,2 vs 102,3 t/s cacheados) y la calidad queda dentro del ruido (50/64 estrictas y 60/64 de contenido frente a 51/64 y 61/64). No compensa como perfil por defecto; queda como variante de 192K en el menú.

**Benchmark local AA-local (2026-12-12).** En el barrido de 20 % de cobertura de AA v4.3.2 (Omniscience + AA-LCR, juez local), Strata IQ3_XXS obtiene **41,2 de AA-local (32,2 de acierto)**, frente a **33,3 (29,2)** de Qwen4 IQ4_XS en llama.cpp con la muestra reducida `fast`. En la muestra grande `quick` de Strata: MMLU-Pro 62,0 %, GSM8K 95,3 %, IFEval 77,5 %, HumanEval 83,0 %, AA-LCR 66,7 %. En la batería `fast` de Qwen4: MMLU-Pro 66,7 %, GSM8K 93,8 %, IFEval 70,0 %, HumanEval 75,0 %. El modelo "pasa" el ciclo de agente en pruebas reales con OpenCode (`smoke` 21 s y tarea multi-fichero 30 s, 5/5 tests).

## Configuración recomendada

Sampling oficial:

| Modo | temperature | top_p | top_k | min_p | presence_penalty | repetition_penalty |
|---|---:|---:|---:|---:|---:|---:|
| Thinking | 1.0 | 0.95 | 20 | 0.0 | 0.0 | 1.0 |
| Non-thinking | 0.7 | 0.80 | 20 | 0.0 | 1.5 | 1.0 |

- **Esfuerzo**: `high` por defecto. En local conviene `low` para agentes con Hermes (la plantilla no soporta `medium`); `xhigh` solo para tareas muy difíciles.
- **Salida**: en contexto de 1M, la ficha recomienda hasta 262.144 tokens de razonamiento y 131.072 de respuesta final. En el portátil, limitar a 8-16K para uso interactivo.
- **Contexto**: el perfil diario usa 128K con KV Q8 y caché MoE de 1.536 MiB. Para 192K con agentes, el mejor equilibrio medido es Strata IQ3_XXS (94 t/s); en llama.cpp, 262K exige 38 capas MoE en CPU y deja ~250 MiB libres.
- **Motor**: para 128K-192K con Strata, `--kv int8 --vram-reserve-mib 256 --prefill 8192 --spec 3` y MTP×3; el perfil de 192K está en `results/agents/strata-qwen4-iq3xxs-20261212/config-192k.json`.

```bash
# Perfil diario de 128K en llama.cpp v1.2.0 (ia-lab)
llama-server -m Qwen4-35B-A3B-UD-IQ4_XS.gguf \
  -c 131072 -ctk q8_0 -ctv q8_0 -ngl 99 -b 2048 -ub 1024 -ncmoe 99 \
  --moe-cache-mib 1536 --moe-cache-cpu-share 0.9 -fa on -fit off \
  --temp 1.0 --top-p 0.95 --top-k 20 --jinja --port 8080

# Variante con MTP×2 (más rápida, ~740 MiB libres)
llama-server -m Qwen4-35B-A3B-UD-IQ4_XS.gguf \
  -c 131072 -ctk q8_0 -ctv q8_0 -ngl 99 -b 2048 -ub 1024 -ncmoe 99 \
  --moe-cache-mib 1536 --moe-cache-cpu-share 0.9 -fa on -fit off \
  --spec-type draft-mtp --spec-draft-n-max 2 --spec-draft-cpu-moe \
  --temp 1.0 --top-p 0.95 --top-k 20 --jinja --port 8080

# Alternativa recomendada para 192K con Strata + IQ3_XXS
strata serve --profile results/agents/strata-qwen4-iq3xxs-20261212/config-192k.json \
  --port 8085 --host 127.0.0.1
```

Notas: el build `7c02357` incorporó el kernel Q8 en la ruta dispersa de Flash Attention; **`v1.2.0`** es el default desde el 17-dic y añade ~458 MiB de margen con MTP. El IQ3_S de llama.cpp se retiró; el IQ3_XXS de Strata es el que conviene para 128K-192K. El modelo necesita ~32 GB de disco para IQ4_XS (y ~38 GB para el pack de Strata) y el PLE se lee desde disco/RAM, así que conviene SSD.

Sources:
- [Qwen/Qwen4-35B-A3B en Hugging Face](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- [Blog de Hugging Face: Welcome Qwen 4](https://huggingface.co/blog/qwen4)
- [Qwen4-35B-A3B en Artificial Analysis](https://artificialanalysis.ai/models/qwen4-35b-a3b)
- [Informe de Qwen4 en ia-lab (KV Q8)](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/qwen4-20261208-q8/INFORME.md)
- [Informe de Strata + Qwen4 IQ3_XXS](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/strata-qwen4-iq3xxs-20261212/INFORME.md)
- [Informe de DFlash2 con Qwen4](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/qwen4-dflash2-20261217/INFORME.md)
- [Benchmark local AA-local (ia-lab)](https://github.com/developer-iperez/ia-lab/blob/main/results/benchmarks/INFORME.md)
