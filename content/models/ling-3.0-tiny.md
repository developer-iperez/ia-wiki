---
title: Ling-3.0-tiny
description: "Modelo de la familia Ling 3.0 (Ant Group / InclusionAI, agosto 2026), publicado en Hugging Face como inclusionAI/Ling-3.0-tiny. Es el miembro ligero de la…"
tags:
  - modelos
  - moe
  - solo-texto
  - instalado
---

Modelo de la familia [Ling 3.0](https://huggingface.co/collections/inclusionAI/ling-30) (Ant Group / InclusionAI, agosto 2026), publicado en Hugging Face como [inclusionAI/Ling-3.0-tiny](https://huggingface.co/inclusionAI/Ling-3.0-tiny). Es el miembro ligero de la familia: un MoE de 7.9B totales con solo **1.3B de parámetros activos por token**, razonador híbrido pensado para **agentes on-device y locales** (DGX Spark, MacBook Apple Silicon, Mac mini) sin GPUs de datacenter.


> [!abstract] De un vistazo
> **Parámetros:** 7.9B MoE (1.3B activos por token: 8 expertos enrutados + 1 compartido de 128)
> **Contexto:** 131.072 tokens (128K)
> **Modalidad:** solo texto (`text-generation`), conversacional
> **Licencia:** MIT

> **Estado en ia-lab (2026-12-22):** instalado y recomendado para documentos largos con agujas y tareas duras. En llama.cpp `v1.2.0` a 115K da **125 t/s** (f16, 1.868 MiB libres); `ngram-simple` acelera la edición de código 185 → 1.005 t/s a costa de −7 % en prosa, por lo que es variante y no default. El borrador DFlash comunitario se descartó (no cabe a 128K y hunde 25K-55K). En `ia.local` es el modelo de calidad de `llama-advanced`: 22,5/45 en la batería de generación frente a 11,0 de MiniCPM5-2B.

## Highlights

- **MoE diminuto en activos, grande en capacidad**: 128 expertos enrutados (8 activos + 1 compartido por token) — con 1.3B activos rinde cerca de densos de 3–4B y supera en agentes a modelos mucho mayores.
- **Atención híbrida-lineal KDA+MLA (3:1)**: 3 capas Kimi Delta Attention (lineal-recurrente, barata en KV-cache) + 1 capa Multi-Head Latent Attention (caché latente comprimida de 576 dims, ~10× menos memoria KV) por bloque de 4 capas; el diseño que en el hermano mayor ([[models/qwen3.5-4b|Qwen3.5-4B]]-like, Flash 124B) va en ratio 5:1.
- **Razonador híbrido conmutabre por petición**: thinking activado por defecto, desactivable con `enable_thinking: false` en `chat_template_kwargs` — un solo modelo para respuestas rápidas y razonamiento multi-paso.
- **Nativo para agentes**: parsers propios de razonamiento y tool-calling (`ling3` en SGLang/vLLM), function calling nativo y prompt caching; validado en más de 10.000 entornos interactivos a nivel de familia.
- **Licencia MIT** (la más permisiva del wiki) y tres precisiones oficiales (BF16, FP8, INT4) más cuantizaciones GGUF de la comunidad.

## Detalle técnico

| | |
|---|---|
| Capas | bloques de 4 × (3 × KDA lineal-recurrente + 1 × MLA latente 576-dim); nº total no publicado |
| Contexto extendido | hasta 262.144 tokens (256K) vía YaRN (factor 2.0), soportado por SGLang/vLLM |
| Frameworks de inferencia | SGLang (imagen docker y cookbook oficiales), vLLM (compilar desde fuente, `trust-remote-code`), Ollama (PR #17643, vía MLX en Apple Silicon, compilar desde fuente), llama.cpp (GGUF de la comunidad), APIs (OpenRouter, Vercel AI Gateway) |

## Resumen esquemático de benchmarks

Comparativa con valores de Artificial Analysis (misma harness, comparables entre sí; los de Qwen y MiniCPM vienen de sus notas en este wiki):

| Benchmark | Ling-3.0-tiny | MiniCPM5-2B | Qwen3.5-4B |
|---|---|---|---|
| GPQA Diamond (conocimiento) | 73.4 | 70.2 | 77.1 |
| HLE (conocimiento extremo) | 9.3 | 8.9 | 7.8 |
| SciCode (código científico) | 24.2 | 26.3 | ~16–18 |
| AA-LCR (contexto largo) | 58.7 | 59.0 | 55.7 |
| τ³-Banking (agentes) | 20.8 | 20.8 | 8.2 |
| GDPval-AA v2 (trabajo real, Elo) | 772 | — | — |

Lectura rápida: con solo 1.3B activos empata con [[models/minicpm5-2b|MiniCPM5-2B]] en contexto largo y agentes (τ³ 20.8) y lo supera en GPQA (73.4 frente a 70.2); frente a [[models/qwen3.5-4b|Qwen3.5-4B]] gana en agentes y contexto largo pero pierde en conocimiento amplio y código científico. Es solo-texto: si hace falta visión, Qwen3.5-4B o [[models/gemma-4-e4b|Gemma-4-E4B]] siguen siendo la opción.

### Artificial Analysis: última versión (consultado 2026-11-11)

- **AA Progress Index v1: 231** ([Ling 3.0 Tiny en AA](https://artificialanalysis.ai/models/ling-3-0-tiny)). Es el índice que AA usa ahora en la comparativa de modelos open source pequeños; no es comparable con el Intelligence Index v4.3.2.
- **AA Intelligence Index v5.0.1: N/A** en la ficha del modelo.
- **Histórico:** Intelligence Index v4.3.2 = 11, consultado vía Wayback el 2026-10-15.

### Histórico: Artificial Analysis v4.3.2 (consulta original)

- [Página del modelo en AA](https://artificialanalysis.ai/models/ling-3-0-tiny): Intelligence Index **11 (v4.3.2, según la copia de AA del 2026-10-15 en Wayback Machine)**, puesto #36/141; en la web actual AA muestra v5.0 sin valor (N/A). Velocidad 57 tok/s (mediana entre proveedores), precio \$0.00/\$0.00 por 1M tokens in/out (InclusionAI y Novita), latencia al primer token ~3.3 s, contexto 262K.
- La model card oficial declara **25 puntos en el índice v4.1.1** y **16 en el Agentic Index** (por encima incluso del Gemma-4-31B en agentes), con >160 tok/s y ~18 s end-to-end para 500 tokens incluyendo thinking. La diferencia con el 11 de v4.3.2 es cambio de versión del índice (v4.1.1 → v4.3.2), no del modelo — mismo patrón que [[models/gemma-4-e4b|Gemma-4-E4B]]/[[models/gemma-4-e2b|Gemma-4-E2B]].
- Lectura: en v4.3.2 queda por debajo de [[models/qwen3.5-4b|Qwen3.5-4B]] (13) y [[models/minicpm5-2b|MiniCPM5-2B]] (12) en índice compuesto. Es rapidísimo por API (132–172 tok/s en InclusionAI) pero muy verboso en el índice (230M tokens, según la misma copia).

### Pruebas en ia.local (CPU) y AA-local (2026-12-12)

En la VM `ia.local` (3 vCPU Intel i3-8109U, 9,7 GiB, sin GPU; ik_llama.cpp `5975424`, 2 hilos, KV Q8, repack), con `Ling-3.0-tiny-Q4_K_M.gguf`:

- llama-bench: pp512 **79,0 t/s**, pp2048 **75,7 t/s**, tg128 **22,1 t/s**.
- Batería de 27 casos: **14/27 estrictos y 17/27 de contenido**, tools **3/3**; tutor de inglés **10/12**, empatado con MiniCPM5-2B.
- Resumen en español de 620 tokens: correcto pero sin números (21,1 t/s, 41,6 s).
- En el benchmark AA-local (muestra `fast`): 9,2 de AA-local y 0,0 de acierto (0/30 Omni; 0/3 LCR, las tres truncadas por el límite de la prueba).

### Generación de material B1/B2 y despliegue en ia.local (2026-12-12)

Batería de 9 encargos largos B1/B2 (gramática, reading, listening, Use of English, JSON, explicación en español, writing con rúbrica, corrección y mini-examen), `max_tokens` 2.048 y sin thinking:

| Métrica | Ling-3.0-tiny | MiniCPM5-2B |
|---|---:|---:|
| Puntuación total (sobre 45) | **22,5** | 11,0 |
| Generación | 21,6-22,1 t/s | 11,9-12,7 t/s |
| Tiempo total de la batería | ~501 s | ~399 s |
| RAM del modelo / disponible | 4,82 GB / ~3,3 GB | 1,4 GB / ~7,9 GB |

- **Fortalezas**: contenido largo y abierto (reading, diálogo, email modelo, JSON válido); es el único que sostiene salidas de más de 1.000 tokens con coherencia. MiniCPM5-2B no sirve para generar material: copia el enunciado, responde en español y deja placeholders o claves inventadas.
- **Límites**: falla en tareas muy estructuradas con muchas secciones (G1 se truncó a 2.048 tokens y repitió; G3 duplicó el bloque; G4 inventó transformaciones), inventa reglas gramaticales en español y en JSON no respeta la distribución de tipos ni el nivel. Usar con guardarraíles: una tarea por petición, plantillas cerradas con validación, revisión humana de claves/gramática y nivel explícito.
- **Aplicado el 12-dic**: `llama-advanced` (`:8083`, alias `met-local`) pasa de MiniCPM5-2B a Ling Q4_K_M con `-c 8192 -t 2 -tb 2 -b 512 -ub 256`, KV q8, `--n-predict 4096` y `--chat-template-kwargs '{"enable_thinking":false}'`; ~22,8 t/s y ~6,83-6,95 GB de RAM (~3,2 GB disponibles). MiniCPM5-2B queda en disco como rollback.

### llama.cpp v1.2.0, n-gramas y DFlash (2026-12-22/23)

Con `Ling-3.0-tiny-Q4_K_M.gguf` y llama.cpp `v1.2.0`, a 115.038 tokens reales (salvo donde se indique), ventana 128K:

| Perfil | Prefill t/s | Generación frío / caché | VRAM libre | Recall / tool |
|---|---:|---:|---:|---|
| 128K FP16, `-ub 512` (defecto) | 1.509 | **124,8 / 125,5** | 1.868 MiB | 3/3 · sí |
| 128K FP16, `-ub 2048` | 1.582 | 125,8 / 126,2 | 1.274 MiB | 3/3 · sí |
| 128K KV Q8 | 1.504 | 86,2 / 86,3 | 2.112 MiB | 3/3 · sí |
| 128K + `ngram-simple` | 1.502 | 108,5 / 111,3 | 1.868 MiB | 3/3 · sí |
| 64K FP16 | 2.498 | 140,3 / 144,1 | 2.364 MiB | 3/3 · sí |

- **`ngram-simple`** (variante, no defecto): reescribir un archivo pasa de 184,8 a **1.004,9 t/s** (3/3 exactas), tras 57K de 149,3 a 671,7 t/s; prosa 187,1 → 173,4 t/s (−7 %) y en 128K lleno −12 %.
- **DFlash2 comunitario descartado** (`yury-kapoyko/Ling-3.0-tiny-UBTree-dflash-GGUF` q8_0, 199 MB, 3 propuestas): en corto a 64K mejora código (182,9→230,7 t/s) y JSON (184,2→283,1), pero no cabe a 128K (KV Q8 pide 2.720 MiB; con KV Q4 falla el búfer de cómputo) y con contexto cae a 25K (165,9→97,4-127,0 t/s) y 55K (151,2→73,3; 65,4 con n-gramas; con KV FP16 no cabe). GGUF borrado; sin cambios de perfil.
- **256K descartado**: el servidor recorta el slot a 131.072 tokens. También se descartaron lote 2.048 y KV Q8 (86 vs 125 t/s).

## Configuración recomendada

**Parámetros de muestreo** (oficiales, únicos):

| temperature | top_p | top_k |
|---|---|---|
| 1.0 | 0.95 | 20 |

- Piensa por defecto (parser `ling3`). Para desactivarlo en una petición: `"chat_template_kwargs": {"enable_thinking": false}`.
- Tool calling con parsers propios `ling3` (en vLLM: `--tool-call-parser ling3 --reasoning-parser ling3 --enable-auto-tool-choice`).
- En el protocolo AA usan `max_new_tokens=32K` con 256K de contexto (Terminal-Bench 2.1, harness Terminus 2, 3 runs por tarea).
- **En local (llama.cpp v1.2.0)**: 128K FP16 es el perfil por defecto (125 t/s @115K y 1.868 MiB libres); 64K opcional (140 t/s @55K, 2.364 MiB libres). Para editar archivos, variante con `--spec-type ngram-simple` (hasta 1.005 t/s; −7 % en prosa). 256K no es viable: el servidor recorta a 131.072.

```bash
# Perfil local por defecto (llama.cpp v1.2.0, RTX 5060 8 GB)
llama-server -m Ling-3.0-tiny-Q4_K_M.gguf -ngl 99 -fa on -c 131072 \
  --temp 1.0 --top-p 0.95 --top-k 20 --jinja --port 8080

# Variante para editar código (misma VRAM, -7 % en prosa)
llama-server -m Ling-3.0-tiny-Q4_K_M.gguf -ngl 99 -fa on -c 131072 \
  --temp 1.0 --top-p 0.95 --top-k 20 --spec-type ngram-simple \
  --jinja --port 8080
```

**Servir localmente**:

```bash
# SGLang (imagen oficial con runtime Ling-3.0, receta de baja latencia con YaRN 256K)
docker pull lmsysorg/sglang:dev-Ling-3.0-tiny
docker run --rm --gpus all --ipc=host --shm-size 32g -p 30000:30000 \
  -e HF_TOKEN=<tu-hf-token> lmsysorg/sglang:dev-Ling-3.0-tiny \
  env SGLANG_ALLOW_OVERWRITE_LONGER_CONTEXT_LEN=1 \
  python3 -m sglang.launch_server --model-path inclusionAI/Ling-3.0-tiny \
    --tp 1 \
    --json-model-override-args '{"rope_scaling":{"rope_type":"yarn","factor":2.0,"rope_theta":6000000,"partial_rotary_factor":0.5,"original_max_position_embeddings":131072}}' \
    --context-length 262144 --speculative-algorithm NEXTN \
    --mem-fraction-static 0.8 --host 0.0.0.0 --port 30000

# vLLM (requiere compilar desde fuente con soporte Ling-3.0)
vllm serve "$MODEL_PATH" --port "$PORT" --trust-remote-code \
  --served-model-name auto --tensor-parallel-size 1 \
  --gpu-memory-utilization 0.85 --enable-prefix-caching \
  --mamba-cache-mode align --enable-auto-tool-choice \
  --tool-call-parser ling3 --reasoning-parser ling3

# Ollama en Apple Silicon (requiere compilar el PR #17643, vía MLX)
git clone https://github.com/ollama/ollama.git && cd ollama
git fetch origin refs/pull/17643/head:bailing-moe-v3 && git switch bailing-moe-v3
cmake -B build . && cmake --build build --parallel 8
OLLAMA_CONTEXT_LENGTH=8192 ./ollama serve
```

Rendimiento local orientativo: FP8 ~100–105 tok/s en DGX Spark y ~86–90 tok/s en MacBook M4 Pro (~8.3 GiB a 8K de contexto); INT4 hasta ~115 tok/s (~6.1 GiB); BF16 ~68–71 tok/s (~14.9 GiB). Funciona con 8 GB de RAM en INT4. Para CPU/edge ligero, usar las [cuantizaciones GGUF de la comunidad](https://huggingface.co/models?other=base_model%3Aquantized%3AinclusionAI%2FLing-3.0-tiny) (ojo: la arquitectura `bailingmoe3` exige builds recientes de llama.cpp/Ollama; los binarios stock antiguos la rechazan). Pesos oficiales por precisión: [Ling-3.0-tiny](https://huggingface.co/inclusionAI/Ling-3.0-tiny) (BF16) y [Ling-3.0-tiny-fp8](https://huggingface.co/inclusionAI/Ling-3.0-tiny-fp8).

Sources:
- [inclusionAI/Ling-3.0-tiny en Hugging Face](https://huggingface.co/inclusionAI/Ling-3.0-tiny)
- [inclusionAI/Ling-3.0-tiny-fp8 en Hugging Face](https://huggingface.co/inclusionAI/Ling-3.0-tiny-fp8)
- [Colección Ling 3.0](https://huggingface.co/collections/inclusionAI/ling-30)
- [Cookbook SGLang para Ling-3.0-tiny](https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.0-tiny)
- [Ling 3.0 Tiny en Artificial Analysis](https://artificialanalysis.ai/models/ling-3-0-tiny)
- [Ling 3.0 Tiny: API providers en AA](https://artificialanalysis.ai/models/ling-3-0-tiny/providers)
- [Ajuste de Ling y LFM3 en llama.cpp (22-dic)](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/llamacpp-ajuste-20261222/INFORME.md)
- [Borrador DFlash de Ling (descartado)](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ling-dflash-20261223/INFORME.md)
- [Batería de generación B1/B2 y despliegue en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-myteacher-generation-20261212/INFORME.md)
