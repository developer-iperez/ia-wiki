---
title: Spark-X2.6-4B
description: "Modelo denso de SparkLLM / XHToken publicado en XHToken/Spark-X2.6-4B el 19 de octubre de 2026. Es el sucesor del Spark-X2.5-4B con la misma arquitectura y…"
tags:
  - modelos
  - denso
  - solo-texto
  - contexto-largo
  - retirado
---

Modelo denso de [SparkLLM / XHToken](https://huggingface.co/XHToken) publicado en [XHToken/Spark-X2.6-4B](https://huggingface.co/XHToken/Spark-X2.6-4B) el 19 de octubre de 2026. Es el sucesor del Spark-X2.5-4B con la misma arquitectura y un post-entrenamiento nuevo, orientado a agentes on-device, tool calling, navegación web y código en una GPU modesta.

> [!abstract] De un vistazo
> **Parámetros:** 4,11B densos (BF16)
> **Contexto:** 1.048.576 tokens (1M)
> **Modalidad:** solo texto (inglés y chino)
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-23):** retirado para liberar espacio (no descartado): el Q4_K_M (3,30 GiB) y el borrador DSpark (1,17 GiB) se borraron el 23-dic; las mediciones y perfiles se conservan en `scripts/model-params.sh` y se puede volver a descargar (`XHToken/Spark-X2.6-4B` y `XHToken/Spark-X2.6-4B-DSpark-GGUF`). Antes de retirarlo, el 17-dic el borrador oficial **DSpark** dejó el perfil recomendado en **96K KV-Q8** (53,2 t/s @82K, 22/24 y recall 3/3); Q8_0 se retiró el 2026-11-26.

## Highlights

- **Misma arquitectura que X2.5, mejores datos**: 4,11B densos, 36 capas con atención híbrida 3:1 (27 capas de ventana deslizante y 9 de atención completa). El salto viene del post-entrenamiento, no del tamaño.
- **Contexto nativo de 1M tokens**: 1.048.576 posiciones en la configuración. En la práctica, el KV completo a 1M costaría ~38,7 GB; en el portátil se han verificado perfiles de 65K a 262K.
- **Tres niveles de pensamiento**: `none`, `low` y `high`. En `high` es donde se midieron los benchmarks del vendor; `none` desactiva el bloque de razonamiento.
- **Fuerte en agentes y código para su tamaño**: BFCL-V4 71,8, τ²-bench 86,9, MCP-Atlas 62,4, BrowseComp 53,1 y SWE-bench Verified 62,8 según el vendor, por encima de varios 9B.
- **Solo texto**, inglés y chino, licencia Apache 2.0 y GGUF oficial para llama.cpp/Ollama/LM Studio.

## Detalle técnico

| | |
|---|---|
| Capas | 36: 27 de atención con ventana deslizante + 9 de atención completa (3:1) |
| Contexto extendido | no aplica; el nativo ya es 1M |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp, Ollama, LM Studio, MLX, Ascend NPU |

## Resumen esquemático de benchmarks

Valores del vendor en modo thinking `high`; algunas cifras de los rivales proceden de sus propias model cards (marcadas con `*` en la tabla original). Escala 0–100:

| Benchmark | Spark-X2.6-4B | Spark-X2.5-4B | Qwen3.5-9B | Qwen3.5-4B |
|---|---:|---:|---:|---:|
| BFCL-V4 (tool calling) | **71,8** | 65,1 | 66,1* | 50,3* |
| τ²-bench (agentes) | **86,9** | 75,1 | 79,1* | 79,9* |
| MCP-Atlas (MCP) | **62,4** | 54,6 | 47,4* | 40,8* |
| BrowseComp (web) | **53,1** | 40,9 | 8,3 | 14,3 |
| SWE-bench Verified | **62,8** | 41,6 | 53,1* | 38,8* |
| SWE-bench Pro | **54,3** | 44,4 | 33,8* | 29,4* |
| AIME 2026 | 91,2 | 90,7 | 88,2 | 83,0 |
| GPQA Diamond | 77,1 | 73,7 | **81,7*** | 76,2 |
| IFEval | 93,6 | 93,0 | 91,5 | 89,8 |
| MRCR v2 512K–1M | 26,0 | 2,9 | **34,3** | 12,2 |

Lectura rápida: el salto grande está en agentes, tool use, navegación y código (SWE-bench Verified +21 puntos sobre X2.5), donde iguala o supera a modelos de 9B. En conocimiento puro y recuperación a 1M sigue por debajo de Qwen3.5-9B; el "1M de contexto" no equivale a "1M de recall".

### Artificial Analysis

- **Sin entrada en AA**: el modelo no aparece en el catálogo de Artificial Analysis (ni Progress Index v1 ni Intelligence Index v5.0.2).
- **Histórico:** tampoco tenía entrada v4.3.2. La referencia de calidad es la tabla del vendor y las pruebas locales.

## Pruebas locales en ia-lab

Equipo: RTX 5060 Laptop de 8 GB, 32 GB de RAM y llama.cpp b12359, full GPU con `-fa on -b 512 -ub 512 --parallel 1`. Se probaron las dos cuantizaciones oficiales: Q4_K_M (3,30 GiB, retirado el 23-dic) y Q8_0 (4,07 GiB, retirado el 26-nov).

| Pesos / KV | Ventana | VRAM libre | Recall sintético | Observación |
|---|---:|---:|---|---|
| Q8_0 / f16 | 65.536 | 814 MiB | 3/3 a 58.736 | Máxima precisión de pesos y caché. |
| Q8_0 / q8_0 | 98.304 | 783–932 MiB | 3/3 a 88.241 | Más ventana con pesos Q8. |
| Q4_K_M / q8_0 | 131.072 | 1.548 MiB | 3/3 a 117.711 | **Perfil recomendado**; 30,7 t/s tras 111.141 tokens. |
| Q4_K_M / q4_0 | 196.608 | 1.758 MiB | 3/3 a 176.721 | Más margen que 256K. |
| Q4_K_M / q4_0 | 262.144 | 651 MiB | 3/3 a 235.696 | Ventana mayor probada; prefill ~290 s. |

`llama-bench` pp512/tg128: Q4 **4.215 / 80,4 t/s**, Q8 **4.417 / 68,4 t/s**. En 24 preguntas cortas sin thinking, Q8 acertó 23/24 y Q4 22/24 con puntuación estricta; las dos sondas de herramientas funcionaron en ambos. El recall usa un documento sintético repetitivo y no demuestra comprensión general.

### DSpark: decodificación especulativa oficial (2026-12-17)

El borrador oficial `XHToken/Spark-X2.6-4B-DSpark-GGUF` (1,17 GiB) ya carga en llama.cpp `v1.2.0` con `--spec-type draft-dspark`. Ajuste óptimo: `--spec-draft-n-max 4`, `--spec-draft-p-min 0`, `--spec-draft-sampling greedy`, `--spec-draft-ngl 99`, KV del borrador igual que la del objetivo y `-ngl 99 -fa on -b 512 -ub 512`. Añade ~1,6 GiB de VRAM y no mejora el prefill.

| Perfil con DSpark×4 | Contexto / KV | Decode | Calidad / recall | VRAM libre carga → mín. |
|---|---:|---:|---|---:|
| **96K KV-Q8 (recomendado)** | 96K / Q8 | **53,2 t/s @82K** (40,7 sin borrador; +31 %) | 22/24; recall 3/3 @88K | 1.138 → 1.010 MiB |
| 64K KV-F16 | 64K / F16 | **69,1 t/s @56K** (+32 %) | 22/24; recall 3/3 @58K | 646 → 542 MiB |
| 128K KV-Q4 | 128K / Q4 | **40,7 t/s @118K** (14,2 base; +187 %); 52,2 con thinking | 20/24; recall 3/3 @117K | 1.550 → 1.422 MiB |
| 192K KV-Q4 (máximo con borrador) | 192K / Q4 | **32,3 t/s @176K** | recall 3/3 @176K | 582 → 454 MiB |
| 32K KV-F16 (máxima velocidad) | 32K / F16 | **104,3 t/s @28K**; prefill 3.031 t/s | 22/24 | 1.798 → 1.694 MiB |

DSpark no degrada la calidad (22/24 frente a 21/24 de baseline en F16; 23/24 salidas idénticas); la cuantización de KV sí pesa: F16/Q8 dan 22/24, Q5_0 21/24 y Q4_0 20/24. DSpark×4 no cabe a 256K Q4 (OOM); 192K es el máximo práctico con borrador y 256K sin borrador (651 MiB libres, ~7,8 t/s) sigue siendo el máximo de lectura. El borrador en CPU o parcial en GPU no compensa.

**Build `v1.2.0` (17-dic).** Frente a `cbd1574`, el prefill corto retrocede **−5,6 %** (4.296,5 → 4.057,1 t/s en `llama-bench -p 512`) y el decode −1,7 % (84,8 → 83,3 t/s); se asocia al cambio de GELU tanh a erf exacto (#34431), sin aislar. El resto de modelos de la colección se mantuvo.

**Benchmark local AA-local (2026-12-12)** con perfil `fast` y KV Q8 sin borrador: 15,8 de AA-local (10,0 de acierto), MMLU-Pro 9,5 %, GSM8K 75,0 % (2/16 truncadas), IFEval 60,0 %, HumanEval 83,3 %, decode corto 84,9 t/s y a 128K 33,6 t/s. Sin índice AA publicado.

## Configuración recomendada

- **Sampling**: `temperature=1.0`, `top_p=0.95`, `top_k=-1` (desactivado).
- **Thinking**: activo por defecto; `high` para matemáticas/código, `low` para equilibrio y `none` para respuestas rápidas (`enable_thinking: false` en la plantilla).
- **Contexto**: con DSpark, **96K KV-Q8** es el mejor equilibrio en 8 GB (53,2 t/s a 82K, 22/24; deja ~1,0 GiB libres) o 64K F16 si se prioriza máxima calidad de KV. Sin borrador, 131K KV-Q8 sigue siendo el perfil histórico y 262K KV-Q4 solo para lectura (~7,8 t/s, prefill ~290 s). El 1M nativo no es viable en 8 GB.

```bash
# Perfil recomendado de 96K con DSpark en 8 GB (llama.cpp v1.2.0)
llama-server -m Spark-X2.6-4B-Q4_K_M.gguf \
  -md models/.drafts/spark-x26/Spark-X2.6-4B-DSpark.gguf \
  -ngl 99 -fa on -c 98304 -ctk q8_0 -ctv q8_0 \
  -b 512 -ub 512 --parallel 1 --jinja \
  --spec-type draft-dspark --spec-draft-n-max 4 --spec-draft-p-min 0 \
  --spec-draft-sampling greedy --spec-draft-ngl 99 \
  --temp 1.0 --top-p 0.95 --top-k -1 --port 8080
```

Sources:
- [XHToken/Spark-X2.6-4B en Hugging Face](https://huggingface.co/XHToken/Spark-X2.6-4B)
- [Repositorio Spark-X2.6 en GitHub](https://github.com/XHToken/Spark-X2.6)
- [Pruebas de Spark-X2.6 en ia-lab](https://github.com/developer-iperez/ia-lab/tree/main/results/agents/spark-x26-20261124)
- [Pruebas de Spark-X2.6 + DSpark](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/spark-x26-dspark-20261217/INFORME.md)
- [A/B de llama.cpp v1.2.0 vs cbd1574](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/build-v1.2.0-20261217/INFORME.md)
