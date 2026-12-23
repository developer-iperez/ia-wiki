---
title: Qwen3.6-35B-A3B
description: "Modelo MoE de la familia Qwen3.6 (Alibaba / Qwen Team), publicado como primer peso abierto de la serie 3.6 en Qwen/Qwen3.6-35B-A3B y en el blog de Qwen…"
tags:
  - modelos
  - moe
  - multimodal
  - contexto-largo
  - retirado
---

Modelo MoE de la familia [Qwen3.6](https://huggingface.co/collections/Qwen/qwen36) (Alibaba / Qwen Team), publicado como primer peso abierto de la serie 3.6 en [Qwen/Qwen3.6-35B-A3B](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) y en el [blog de Qwen](https://qwen.ai/blog?id=qwen3.6-35b-a3b). Tiene 35B totales con 3B activos por token, pensado para agentes de código y uso de herramientas en local con una GPU de consumo más RAM de sistema.


> [!abstract] De un vistazo
> **Parámetros:** 35B totales, 3B activos (MoE, 256 expertos, 8 enrutados + 1 compartido)
> **Contexto:** 262.144 tokens (262K)
> **Modalidad:** texto + imagen + vídeo (entrada), salida solo texto
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-23):** retirado para liberar espacio el 23-dic (GGUF `UD-Q4_K_XL`, 22,4 GB, borrado; no descartado, se puede volver a descargar). Antes de retirarlo, el perfil de 128K se ajustó el 22-dic a lote 2.048 y caché MoE 512 MiB: **754 t/s de prefill, 36,8 / 38,1 t/s y 1.170 MiB libres**, con calidad idéntica (54/64 estrictas y 62/64 de contenido); 32K con lote 4.096 y caché 1.536 da 1.403 t/s de prefill; 256K KV Q8 recupera 3/3 a 245K a 16,2 t/s. Qwen4 lo supera en velocidad e índice (305,1 frente a 260,3).

## Highlights

- **Enfoque en código agentico**: según la ficha oficial, mejora el trabajo con flujos de frontend y razonamiento a nivel de repositorio; el release prioriza estabilidad y utilidad real frente a la versión 3.5.
- **Preservación del pensamiento**: opción `preserve_thinking` para retener el razonamiento de mensajes históricos, pensada para agentes (mejor consistencia y menos tokens redundantes).
- **Arquitectura híbrida**: 40 capas en bloques `10 × (3 × Gated DeltaNet → MoE, 1 × Gated Attention → MoE)`, con 256 expertos de los que se activan 8 enrutados + 1 compartido.
- **Multimodal**: encoder de visión integrado (imagen y vídeo, entrada); la salida es solo texto.
- **Contexto largo**: 262.144 tokens nativos, ampliable a ~1.010.000 con YaRN (con la advertencia de la ficha sobre escalado estático).

## Detalle técnico

| | |
|---|---|
| Capas | 40; híbrido Gated DeltaNet + Gated Attention, ambos seguidos de MoE |
| Contexto extendido | hasta ~1.010.000 tokens con YaRN (`factor` 4.0, configurable) |
| Frameworks de inferencia | Transformers, vLLM (≥0.19), SGLang (≥0.5.10), KTransformers; GGUF para llama.cpp/Ollama/LM Studio es de la comunidad (no documentado en la ficha oficial) |

## Resumen esquemático de benchmarks

Valores del vendor (ficha oficial de Hugging Face / blog de Qwen), no reproducidos de forma independiente. Columnas: Qwen3.6-35B-A3B frente a su predecesor directo y a dos modelos de tamaño similar que aparecen en la misma tabla del vendor:

| Benchmark | Qwen3.6-35B-A3B | Qwen3.5-35B-A3B | Gemma4-26B-A4B | Qwen3.5-27B (denso) |
|---|---|---|---|---|
| SWE-bench Verified (agente código) | 73.4 | 70.0 | 17.4 | 75.0 |
| Terminal-Bench 2.0 (terminal) | 51.5 | 40.5 | 34.2 | 41.6 |
| MMLU-Pro (conocimiento) | 85.2 | 85.3 | 82.6 | 86.1 |
| GPQA (ciencia, razonamiento) | 86.0 | 84.2 | 82.3 | 85.5 |
| AIME26 (mates) | 92.7 | 91.0 | 88.3 | 92.6 |
| TAU3-Bench (agente general) | 67.2 | 68.9 | 59.0 | 68.4 |

Lectura rápida: destaca en código agentico y terminal frente a su predecesor (SWE-bench Verified 73.4 y Terminal-Bench 51.5) y compite de tú a tú con el denso Qwen3.5-27B en conocimiento y mates; en TAU3-Bench queda ligeramente por debajo del 3.5-35B-A3B y del 27B denso.

### Artificial Analysis: última versión (consultado 2026-11-11)

- **AA Progress Index v1: 261 (reasoning) / 246 (non-reasoning)** ([Qwen3.6 35B A3B en AA](https://artificialanalysis.ai/models/qwen3-6-35b-a3b)). Es el índice que AA usa ahora en la comparativa de modelos open source pequeños; no es comparable con el Intelligence Index v4.3.2.
- **AA Intelligence Index v5.0.1: N/A** en la ficha del modelo.
- **Histórico:** Intelligence Index v4.3.2 = 18, consultado vía Wayback el 2026-10-15.

### Histórico: Artificial Analysis v4.3.2 (consulta original)

- **Intelligence Index v4.3.2: 18** (copia de AA del 2026-10-15 en Wayback Machine, variante *reasoning*). La [página actual](https://artificialanalysis.ai/models/qwen3-6-35b-a3b) muestra el índice v5.0 como N/A.
- Datos de AA visibles hoy: 36B totales / 3B activos, contexto 262k, texto+imagen+vídeo de entrada, licencia Apache 2.0, ~133 tokens/s en la API de Alibaba (precio \$0.38 entrada / \$2.25 salida por millón).

### Referencia local en ia-lab (diciembre 2026)

En la comparativa de 128K frente a Qwen4, con `-c 131072`, KV FP16 y caché MoE de 1.024 MiB, Qwen3.6 `UD-Q4_K_XL` dio **461,8 t/s de prefill y 29,0 t/s de generación** a 129.024 tokens (31,4 t/s con el prefijo en caché), con 1.023 MiB libres. La petición fría tardó 292,6 s. En las 64 preguntas directas históricas alcanzó **63/64 de contenido y 54/64 estrictas**. Qwen4 con el mismo tipo de perfil hace 630,9 / 36,2 t/s y 215,1 s en frío, por eso pasa a ser el recomendado.

Con MTP y caché MoE ajustada, Qwen3.6 sigue siendo competitivo a contexto medio: 46,7 t/s cortos a 32K con 2.560 MiB de caché, y ~40,7 t/s a 128K tras un prompt de ~8K. Para 262K, el perfil de lectura con expertos en CPU mantiene ~33 t/s.

Con llama.cpp `v1.2.0` (17-dic) el prefill corto sube ~2,7 % (418 → 429,5 t/s en el A/B con `cbd1574`), sin cambio apreciable en decode. En el benchmark local AA-local (muestra `fast`, 2026-12-12): **24,2 de AA-local (22,5 de acierto)**, MMLU-Pro 47,6 %, GSM8K 93,8 %, IFEval 70,0 %, HumanEval **91,7 % (11/12, el mejor de la colección)**, decode corto 19,6 t/s con `--cpu-moe` y ~30,3 t/s a 128K. Su punto débil en ese barrido es conocimiento y AA-LCR (0/3, todas truncadas con el límite de la prueba).

### Ajuste de llama.cpp: lote 2.048 y caché 512 (2026-12-22)

Mismo GGUF `UD-Q4_K_XL` y llama.cpp `v1.2.0`, KV FP16, `--cpu-moe`, 8 hilos y ventana de 131.072. A/B alternado (ABC CBA) a 24K y una pasada a 128K por perfil:

| Contexto | Perfil (caché MoE / lote) | Tokens | Prefill t/s | Gen frío / caché | VRAM libre |
|---|---|---|---:|---:|---:|
| 24K | A: 1024 / 1024 (antes) | 23.981 ×2 | 572 / 467 | 44,0 / 48,4 y 45,6 / 47,3 | 1.112 MiB |
| 24K | B: 1024 / 2048 | 23.981 ×2 | 905 / 882 | 46,8 / 49,0 y 45,7 / 48,6 | 700 MiB |
| 24K | **C: 512 / 2048** | 23.981 ×2 | 824 / 905 | 41,6 / 46,3 y 43,1 / 45,1 | 1.198 MiB |
| 128K | A: 1024 / 1024 (antes) | 128.508 | 516 | 33,5 / 34,5 | 1.112 MiB |
| 128K | B: 1024 / 2048 | 128.508 | 663 | 34,0 / 34,9 | 678 MiB |
| **128K** | **C: 512 / 2048 (elegido)** | 128.508 | **754** | **36,8 / 38,1** | **1.170 MiB** |
| 32K | 2560 / 512 (antes) | 23.981 | 376 | 49,3 / 52,5 | 1.726 MiB |
| 32K | 2560 / 2048 | 23.981 | 926 | 47,7 / 49,8 | 1.440 MiB |
| **32K** | **1536 / 4096** | 23.981 | **1.403** | 52,8 / 52,0 | 1.828 MiB |
| 256K KV Q8 | 512 / 2048 | 245.012 | 617 | 15,5 / 15,6 | 286 MiB |
| 256K KV Q8 | sin caché / 2048 | 245.012 | 628 | **16,2 / 16,1** | 790 MiB |

- **Calidad**: A y C dan lo mismo (54/64 estrictas y 62/64 de contenido; fallan los mismos dos casos); `extract3` con 12 semillas 6/12 (A) vs 9/12 (C), tools 4/4.
- **Descartado**: KV Q8 a 128K (más lento, 45 vs 52 t/s a 24K), lote 4.096 a 128K (solo 330 MiB libres), 6-7 hilos y añadir `ngram-simple` (52,0 vs 47,7 t/s de mediana, ganancia insuficiente).
- El perfil C pasó a ser el defecto en menú/TUI/Hermes; con la retirada del GGUF el 23-dic el preset `qwen36` de Hermes desapareció (los perfiles quedan en `scripts/model-params.sh`). Sin probar: sesiones largas ni tareas reales de Hermes con el perfil nuevo.

## Configuración recomendada

Sampling oficial, según la ficha de Hugging Face (el modelo piensa por defecto):

| Modo | temperature | top_p | top_k | presence_penalty |
|---|---|---|---|---|
| Thinking, uso general | 1.0 | 0.95 | 20 | 1.5 |
| Thinking, código de precisión (p. ej. WebDev) | 0.6 | 0.95 | 20 | 0.0 |
| Instruct / no-thinking | 0.7 | 0.80 | 20 | 1.5 |

- **Longitud de salida**: la ficha recomienda 32.768 tokens para la mayoría de consultas y hasta 81.920 para problemas muy complejos (mates, competición).
- **Activación de modos**: thinking es el comportamiento por defecto. Para desactivarlo, `chat_template_kwargs: {"enable_thinking": false}` (en Model Studio, `enable_thinking: false` directamente). Qwen3.6 no soporta los *soft switches* `/think` y `/nothink` de Qwen3.
- **Contexto**: la ficha aconseja mantener al menos 128K de contexto para preservar las capacidades de razonamiento.
- **Perfil local de 128K (22-dic)**: KV FP16, `--cpu-moe`, `--moe-cache-mib 512` y lote 2.048 (`-ub 2048`); 32K con `--moe-cache-mib 1536 -b 4096 -ub 4096`; 256K con KV Q8, `--moe-cache-mib 512 -ub 2048` (~16 t/s). El GGUF se retiró el 23-dic; para recuperarlo, descargar `unsloth/Qwen3.6-35B-A3B-GGUF`.

```bash
# vLLM (vllm>=0.19)
vllm serve Qwen/Qwen3.6-35B-A3B --port 8000 --max-model-len 262144 --reasoning-parser qwen3

# vLLM con tool calling
vllm serve Qwen/Qwen3.6-35B-A3B --port 8000 --max-model-len 262144 \
  --reasoning-parser qwen3 --enable-auto-tool-choice --tool-call-parser qwen3_coder

# SGLang (sglang>=0.5.10)
python -m sglang.launch_server --model-path Qwen/Qwen3.6-35B-A3B --port 8000 \
  --context-length 262144 --reasoning-parser qwen3 --tool-call-parser qwen3_coder

# Transformers (servidor ligero para pruebas)
pip install "transformers[serving]"
transformers serve Qwen/Qwen3.6-35B-A3B --port 8000 --continuous-batching
```

Notas: la ficha oficial usa 8 GPUs con tensor parallel (`--tp-size 8` / `--tensor-parallel-size 8`) para el contexto completo; en una sola GPU hay que reducir `--max-model-len`. Para solo texto, vLLM admite `--language-model-only` y libera memoria del encoder de visión. MTP (speculative decoding) está soportado con `--speculative-config '{"method":"qwen3_next_mtp","num_speculative_tokens":2}'` en vLLM.

En local con GGUF (cuantización Q4 de unsloth, ~20,8 GiB) el perfil de 128K usa 131K de contexto en lugar de 262K por memoria; para extender más allá de 262K, la ficha documenta YaRN, pero es escalado estático y puede degradar textos cortos, así que solo conviene activarlo si el caso lo exige. El GGUF `UD-Q4_K_XL` se borró el 2026-12-23 para liberar 22,4 GB; las mediciones y perfiles se conservan.

Sources:
- [Qwen/Qwen3.6-35B-A3B en Hugging Face](https://huggingface.co/Qwen/Qwen3.6-35B-A3B)
- [Blog de Qwen: Qwen3.6-35B-A3B](https://qwen.ai/blog?id=qwen3.6-35b-a3b)
- [Qwen3.6-35B-A3B en Artificial Analysis](https://artificialanalysis.ai/models/qwen3-6-35b-a3b)
- [Ajuste de llama.cpp para Qwen3.6 (lote 2.048 y caché 512)](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/qwen36-ajuste-20261222/INFORME.md)
