---
title: LFM3-1.7B
description: "Modelo de texto de Liquid AI de la familia LFM3, publicado en Hugging Face como LiquidAI/LFM3-1.7B. Está pensado para agentes locales, tool calling y salidas…"
tags:
  - modelos
  - denso
  - solo-texto
  - contexto-largo
  - instalado
---

Modelo de texto de [Liquid AI](https://huggingface.co/LiquidAI) de la familia [LFM3](https://huggingface.co/collections/LiquidAI/lfm3), publicado en Hugging Face como [LiquidAI/LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B). Está pensado para agentes locales, tool calling y salidas estructuradas en dispositivos o GPU modesta, y se basa en su nueva arquitectura tri-híbrida (convoluciones cortas, atención con ventana deslizante y atención global).


> [!abstract] De un vistazo
> **Parámetros:** 1,73B denso (checkpoint post-entrenado, solo texto)
> **Contexto:** 256K tokens (entrada + salida) según la ficha oficial
> **Modalidad:** solo texto; 16 idiomas declarados (incluye español, EN, ZH, FR, DE, IT, JA, KO, PT, AR, VI, TH, ID, HI, RU, PL)
> **Licencia:** LFM Open License v1.0 (licencia propia de Liquid AI, no Apache 2.0)

> **Estado en ia-lab (2026-12-12):** instalado y recomendado como agente ligero ultra-rápido (1 GB, 131K, tools). La variante comunitaria `LFM3-1.7B-Looped` se probó y descartó el 2026-12-09: el bucle funciona, pero cuesta un 12-13 % de velocidad y no mejora la calidad; además es un checkpoint Base. En `ia.local` fue reemplazado como `llama-fast` por Qwen3.5-0.8B el 12-dic.

## Highlights

- **Arquitectura tri-híbrida**: 24 capas con 13 convoluciones cortas con puertas, 5 de atención con ventana deslizante y 6 de atención global. Mezcla pensada para bajo coste de memoria en contexto largo.
- **Post-entreno para agentes**: SFT, RL mixto, destilación on-policy multi-dominio (MOPD) desde seis profesores RL especializados (código, mates, tool use, contexto largo, agentes y flujos empresariales) y RL agéntico final. El vendor lo orienta a harnesses como Hermes Agent, Pi u OpenClaw.
- **Edge**: en 4 bits ocupa unos 1 GB de memoria según Liquid AI, y las pruebas de edge del vendor (32K de contexto) lo sitúan con el menor consumo de memoria frente a los modelos comparados.
- **Especialización rápida**: recetas de SFT, DPO, GRPO y CPT con TRL en un solo GPU (cookbook de Liquid AI).
- **Formatos amplios**: BF16, FP8, NVFP4, GGUF, MLX 4 bits y ONNX. Vocabulario de 128K tokens y 16 idiomas declarados.

## Detalle técnico

| | |
|---|---|
| Capas | 24: 13 convoluciones cortas con puertas, 5 de atención con ventana deslizante, 6 de atención global |
| Contexto extendido | no aplica (el 256K es el contexto de la ficha; ver nota de uso práctico abajo) |
| Frameworks de inferencia | vLLM, SGLang, Transformers (`trust_remote_code=True`), llama.cpp / Ollama / LM Studio (GGUF), MLX, ONNX Runtime, Docker Model Runner |

Nota de uso práctico (datos locales, no del vendor): en la prueba local con llama.cpp y GGUF Q4_K_M, el recall verificado fue 3/3 a 100K con `-c 131072`; el 256K nativo no se ha probado.
## Resumen esquemático de benchmarks

Comparativa según la ficha oficial de Hugging Face (valores del vendor, reproducidos por Liquid AI; no verificados de forma independiente). Escala 0–100:

| Benchmark | LFM3-1.7B | MiniCPM5-2B | LFM2.5-2.6B | Qwen3.5-4B |
|---|---|---|---|---|
| GPQA Diamond (conocimiento científico) | 63.37 | 65.15 | 57.78 | 75.76 |
| LiveCodeBench v6 (código) | 73.46 | 70.52 | 60.57 | 61.99 |
| IFEval (instrucciones) | 96.66 | 87.83 | 95.39 | 92.52 |
| BFCL V4 (tool use) | 71.39 | 62.65 | 55.89 | 55.12 |
| RULER 128K (contexto largo) | 65.56 | 37.96 | 1.15 | 84.63 |
| SWE-bench Verified (OpenCode, agente código) | 43.40 | 34.80 | 18.00 | 41.20 |

Lectura rápida: según el vendor destaca en instrucciones, tool use y código para su tamaño, y en agentes (LiveClaw 45.60, por encima de Qwen3.5 9B con 35.77). Queda por detrás de Qwen3.5-4B en conocimiento científico (GPQA) y en RULER 128K, y en razonamiento difícil (HLE sin herramientas 7.17) está en el rango bajo. El vendor no recomienda el modelo para programación agéntica compleja ni para razonamiento multi-paso largo por su tamaño.

### Artificial Analysis (consultado 2026-12-09)

- **AA Progress Index v1: 228,6** ([LFM3-1.7B en AA](https://artificialanalysis.ai/models/lfm3-1-7b)), la misma escala que usa la tabla de la wiki. Aparece publicado en AA desde finales de octubre de 2026; la consulta anterior del wiki no lo recogía.
- **AA Intelligence Index v5.0.2: 6**.

### Variante Looped: probada y descartada (2026-12-09)

`vaultpls/LFM3-1.7B-Looped` (Q8_0, 2,10 GiB) es el checkpoint **Base** de LFM3 con las capas 8-11 ejecutadas dos veces (28 capas físicas) y las post-normas escaladas a 0,5. No añade pesos nuevos; el autor lo presenta como una mejora "gratis" de razonamiento. En ia-lab se comparó contra el LFM3 instruct Q8_0 (1,85 GiB):

| Métrica | Looped | Instruct | Coste |
|---|---:|---:|---:|
| llama-bench pp512 | 9.778 t/s | 11.248 t/s | −13,1 % |
| llama-bench tg128 | 138,4 t/s | 158,0 t/s | −12,4 % |
| 129K, generación | 65,5 t/s | 74,2 t/s | −11,7 % |
| 262K, generación | 38,7 t/s | 43,4 t/s | −10,8 % |
| Recall 8K / 129K / 258K | 3/3 / **0/3** / **0/3** | 3/3 / 3/3 / 0/3 | — |
| Directo (54) | 24/54 | 26/54 | −2 |
| Thinking (16) | 5/16 | 5/16 | igual |
| Herramientas | 6/6 | 6/6 | igual |

El bucle sobrevive al GGUF y mantiene la ventana de 262K a 38,7 t/s, pero no mejora la calidad en la batería del repo y rompe el recall a 129K. Al ser Base no sustituye al instruct instalado. Reevaluar solo si aparece una versión instruct del loop.

### Medidas recientes (diciembre 2026)

- Con llama.cpp `v1.2.0` frente a `cbd1574`, el benchmark corto queda prácticamente igual (+0,1 % prefill, +0,5 % decode).
- En `ia.local` (ik, 2 hilos, CPU): pp512 61,1 / pp2048 59,4 / tg128 17,7 t/s; 12/27 estrictos, tools 3/3, 8/12 en tutor y 14,2 t/s en el resumen en español (el más fiel, 54,1 s).
- En el benchmark AA-local (`fast`): 11,7 de AA-local y 2,5 de acierto; MMLU-Pro 23,8 %, GSM8K 25 % (15/16 truncadas, no válido), IFEval 50 %, HumanEval 50 %, decode corto 204,9 t/s y 103 t/s a 128K.

## Configuración recomendada

- **Sampling general** (chat, tool use, agentes, código): `temperature=0.1, top_k=50, repetition_penalty=1.1`.
- **Sampling matemático/STEM**: `temperature=1.0, top_p=0.95, top_k=20`.
- **Longitud de salida**: el modelo piensa por defecto (bloque `<think>` en inglés, a menudo 100-700 tokens incluso en preguntas triviales). Con `max_tokens` de 512 la respuesta puede salir vacía; usar 4096 o más. La plantilla acepta `"enable_thinking": false` por API (verificado localmente).
- **Modo de razonamiento**: la ficha no documenta un flag oficial de activación/desactivación más allá de la plantilla de chat; los detalles de tool calling están en la plantilla del repositorio.

```bash
# vLLM
vllm serve LiquidAI/LFM3-1.7B --port 8000

# SGLang
python3 -m sglang.launch_server --model-path LiquidAI/LFM3-1.7B \
  --host 0.0.0.0 --port 30000

# llama.cpp (GGUF; requiere build con soporte de arquitectura lfm3, ≥b11960 según pruebas locales)
llama-server -m LFM3-1.7B-Q4_K_M.gguf -ngl 99 \
  --temp 0.1 --top-k 50 --repeat-penalty 1.1 -c 131072

# Transformers (requiere trust_remote_code=True)
pip install -U transformers accelerate
```

Notas: para GGUF usar el repositorio oficial [LiquidAI/LFM3-1.7B-GGUF](https://huggingface.co/LiquidAI/LFM3-1.7B-GGUF) (Q4_K_M y Q8_0 probados localmente; Q4_K_M con +23 % de velocidad de decodificación frente a Q8_0 y paridad de calidad en las sondas locales). Para Apple Silicon, [LFM3-1.7B-MLX-4bit](https://huggingface.co/LiquidAI/LFM3-1.7B-MLX-4bit). Para GPU hay también variantes [FP8](https://huggingface.co/LiquidAI/LFM3-1.7B-FP8) y [NVFP4](https://huggingface.co/LiquidAI/LFM3-1.7B-NVFP4) para SGLang. Troubleshooting: si la salida llega vacía o cortada con `finish=length`, subir `max_tokens`. Con `-c 65536` el Q4 ocupa unos 2,5 GB de VRAM y con 131072 unos 3,3 GB (medido en RTX 5060).

Sources:
- [LiquidAI/LFM3-1.7B en Hugging Face](https://huggingface.co/LiquidAI/LFM3-1.7B)
- [LiquidAI/LFM3-1.7B-GGUF en Hugging Face](https://huggingface.co/LiquidAI/LFM3-1.7B-GGUF)
- [Blog de lanzamiento LFM3 (Liquid AI)](https://www.liquid.ai/blog/lfm3)
- [Colección LFM3 en Hugging Face](https://huggingface.co/collections/LiquidAI/lfm3)
