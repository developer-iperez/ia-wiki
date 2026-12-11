---
title: MiniCPM5-15B-A2.5B
description: "Modelo MoE de OpenBMB publicado el 3 de diciembre de 2026 en openbmb/MiniCPM5-15B-A2.5B. Es el primer MoE de la familia MiniCPM5 y está diseñado para agentes…"
tags:
  - modelos
  - moe
  - solo-texto
  - contexto-largo
  - retirado
---

Modelo MoE de [OpenBMB](https://huggingface.co/openbmb) publicado el 3 de diciembre de 2026 en [openbmb/MiniCPM5-15B-A2.5B](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B). Es el primer MoE de la familia MiniCPM5 y está diseñado para agentes on-device: 15B totales, 2,5B activos, 524.288 tokens de contexto y un borrador DSpark opcional. La ficha lo presenta como el mejor modelo de menos de 20B en el índice de Artificial Analysis en el momento de su lanzamiento.

> [!abstract] De un vistazo
> **Parámetros:** 15B totales, 2,5B activos (MoE, 160 expertos, 16 enrutados + 1 compartido)
> **Contexto:** 524.288 tokens (512K)
> **Modalidad:** solo texto
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-12-08):** probado y retirado el mismo día. Se borraron el GGUF Q4_K_M (8,49 GiB) y el borrador DSpark (862 MB). A 128K no supera a Qwen4-35B IQ4 con KV Q8: 35,1 vs 39,3 t/s, 447 vs 1.059 MiB libres y AA 11 frente a 18 (v4.3.2). La receta se conserva en `scripts/model-params.sh` por si se vuelve a descargar.

## Highlights

- **MoE de 15B / 2,5B activos**: 28 capas, 160 expertos enrutados (16 activos + 1 compartido) y GQA 32Q/2KV. Layer 0 es un MLP denso; el resto es MoE.
- **Contexto nativo de 524.288 tokens** (512K), uno de los más grandes de su clase; thinking activo por defecto y modo directo con `enable_thinking: false`.
- **Pensado para móvil y PC**: el vendor declara 52 t/s en un iPhone 18 Pro Max sin límite de memoria y 30 t/s con ~3 GB; en llama.cpp el GGUF Q4_K_M ocupa 8,49 GiB.
- **Calidad de razonamiento alta para su tamaño**: 7/8 en la batería de razonamiento de ia-lab con thinking (4/4 en los problemas de razonamiento), frente a 16/27 en modo directo; tool calling correcto solo con thinking.
- **IMO/CMO**: el vendor certifica oro en CMO 2026 (123/126) y 32 puntos en IMO 2026, por encima de la línea de oro (29).

## Parámetros, contexto y tipo de inferencia

| | |
|---|---|
| Parámetros | 15B totales, 2,5B activos (MoE, 160 expertos, 16 enrutados + 1 compartido) |
| Capas | 28: capa 0 densa (MLP 8.192) + 27 MoE; hidden 2.048; GQA 32Q/2KV |
| Contexto nativo | 524.288 tokens (512K) |
| Contexto extendido | no aplica; el nativo ya es 512K |
| Modalidad | solo texto |
| Licencia | Apache 2.0 |
| Frameworks de inferencia | Transformers, vLLM, SGLang, llama.cpp / Ollama / LM Studio, MLX, iOS |

## Resumen esquemático de benchmarks

El vendor publica la tabla como imagen; los valores independientes disponibles son los de Artificial Analysis. La comparación de abajo usa el índice de AA y los resultados locales de ia-lab:

| Benchmark | MiniCPM5-15B-A2.5B | Qwen4-35B-A3B | Qwen3.6-35B-A3B |
|---|---:|---:|---:|
| AA Intelligence Index v5.0.2 | 11 | **25** | N/A |
| AA Progress Index v1 | 264,2 | **305,1** | 260,3 |
| Razonamiento local (batería ia-lab) | 7/8 (thinking) | 13/16 (subconjunto) | — |
| Directo local (27 casos) | 16/27 (una semilla) | **32/54** (dos semillas) | — |
| Herramientas (sondas) | ✓ con thinking | ✓ | ✓ |

Lectura rápida: a igualdad de ventana, Qwen4 es más rápido, deja más VRAM y tiene mejor índice; MiniCPM5-15B solo gana en tamaño de descarga (8,5 vs 32 GB) y en el consumo on-device. Para este portátil no compensa.

### Artificial Analysis

- **AA Intelligence Index v5.0.2: 11**, consultado el 2026-12-09.
- **AA Progress Index v1: 264,2**.
- **Histórico:** Intelligence Index v4.3.2 = 11, el valor que usa ia-lab para comparar con Qwen4 (18). El vendor lo anunció como el mejor modelo de menos de 20B en el momento del lanzamiento; Nanbeige4.3-3B lo superó al día siguiente (15).

## Pruebas locales en ia-lab

Equipo: RTX 5060 Laptop de 8 GB, 32 GB de RAM y llama.cpp `7c02357`. GGUF oficial Q4_K_M (8,49 GiB) y borrador DSpark Q8_0 (862 MB). Thinking activo por defecto.

| Perfil | Contexto | Prefill t/s | Decode t/s | VRAM libre | Recall |
|---|---:|---:|---:|---:|---:|
| 8K FP16 + DSpark×7, sin thinking, `-ncmoe 14` | 8.192 | 1.024,8 | **88,9** | 661 MiB | 3/3 |
| 32K FP16, `-ncmoe 12` | 32.768 | 1.406,1 | 54,9 | 737 MiB | 3/3 |
| 32K FP16 + DSpark×7, `-ncmoe 18` | 32.768 | 1.270,1 | 50,5 | 271 MiB | 3/3 |
| **64K FP16, `-ncmoe 16`** | **65.536** | **946,6** | **39,9** | **897 MiB** | **3/3** |
| 64K FP16 + DSpark×7, `-ncmoe 24` | 65.536 | 826,7 | 20,2 | 843 MiB | 3/3 |
| **128K FP16 + caché MoE 2 GiB, `-ncmoe 28`** | **131.072** | **579,0** | **33,7 / 35,1** | **447 MiB** | **3/3** |
| 128K FP16, `-ncmoe 21` | 131.072 | 598,8 | 29,0 | 405 MiB | 3/3 |
| 128K KV-Q8, `-ncmoe 15` | 131.072 | 635,5 | 10,8 | 389 MiB | 3/3 |
| 256K KV-Q4, `-ncmoe 16` | 262.144 | 344,1 | 2,2 | 587 MiB | 2/3 |

El mejor perfil a 128K es **n28 + caché MoE de 2 GiB**: 33,7 t/s en frío y 35,1 en caliente, 447 MiB libres y 3/3. Aun así no supera a Qwen4-35B IQ4 con KV Q8 (39,3 t/s, 1.059 MiB, AA 18 vs 11). La ventana nativa de 512K carga con KV-Q4 y responde a un prompt corto (679,3 t/s de prefill, 26,4 t/s, 1.577 MiB), pero un prefill profundo no es práctico. DSpark solo compensa a 8K; a 32K/64K la pérdida por mandar más expertos a la CPU supera la ganancia del borrador.

Calidad comparativa con la batería de Qwen4: **7/8 con thinking** (razonamiento 4/4) y **16/27 en modo directo**. Thinking recupera los cuatro problemas de razonamiento a cambio de más tokens; la aritmética elemental y el código de varios pasos siguen flojos. Tool calling correcto con thinking (`consultar_tiempo` con `auto` y `required`, y `consultar_stock`); sin thinking la consulta de stock falla. Para MCP/agentes usar el perfil con thinking; el de 8K+DSpark es solo velocidad/chat.

## Configuración recomendada

- **Sampling**: el de la ficha; thinking por defecto. Para modo directo, `enable_thinking: false`.
- **Contexto**: 128K con `-ncmoe 28` y caché MoE de 2 GiB es el mejor equilibrio; 64K con `-ncmoe 16` si se quiere más margen.
- **DSpark**: solo útil a 8K; no usarlo a 32K+.
- **Herramientas**: usar thinking; sin thinking la consulta de stock falla.

```bash
# Mejor perfil de 128K (histórico)
llama-server -m MiniCPM5-15B-A2.5B-Q4_K_M.gguf \
  -ngl 99 -ncmoe 28 --moe-cache-mib 2048 -fa on -c 131072 \
  -b 2048 -ub 512 --jinja --port 8080
```

Sources:
- [openbmb/MiniCPM5-15B-A2.5B en Hugging Face](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B)
- [Repositorio MiniCPM en GitHub](https://github.com/OpenBMB/MiniCPM)
- [MiniCPM5-15B-A2.5B en Artificial Analysis](https://artificialanalysis.ai/models/minicpm5-15b-a2-5b)
- [Informe de MiniCPM5-15B en ia-lab](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/minicpm5-15b-20261208/INFORME.md)
