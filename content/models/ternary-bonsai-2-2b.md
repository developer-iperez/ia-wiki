---
title: Ternary-Bonsai-2-2B
description: "Modelo de la familia Bonsai 2 (PrismML), publicado como prism-ml/Ternary-Bonsai-2-2B-gguf. Es un modelo de visión y lenguaje de ~2B con pesos ternarios derivado de Qwen3.5-2B."
tags:
  - modelos
  - denso
  - multimodal
  - contexto-largo
  - descartado
---

Modelo de la familia [Bonsai 2](https://huggingface.co/collections/prism-ml/bonsai-2) (PrismML), publicado en [prism-ml/Ternary-Bonsai-2-2B-gguf](https://huggingface.co/prism-ml/Ternary-Bonsai-2-2B-gguf). Es un modelo de visión y lenguaje de ~2B con pesos ternarios {-1, 0, +1}, derivado de Qwen3.5-2B y pensado para ejecución local en CPU o GPU modesta.

> [!abstract] De un vistazo
> **Parámetros:** ~2B (backbone Qwen3.5-2B con pesos ternarios; 18 capas de atención lineal + 6 de atención completa) + torre de visión opcional
> **Contexto:** 262.144 tokens (262K, heredado de Qwen3.5-2B)
> **Modalidad:** texto + imagen (mmproj opcional); salida solo texto
> **Licencia:** Apache 2.0

> **Estado en ia-lab (2026-11-18):** probado en la VM `ia.local` (CPU, sin GPU) y descartado para uso autónomo. Completa tareas sencillas con herramientas pero inventó datos en una prueba real con Hermes; se borró en la limpieza de modelos de `ia.local`.

## Highlights

- **Pesos ternarios con escala por grupo**: embeddings, proyecciones de atención, MLP y LM head atado en {-1, 0, +1} con escala FP16 por grupo; solo un ~0,5 GB de pesos en los empaquetados ternarios.
- **Tres empaquetados del mismo modelo**: PQ2_0 (0,52 GB), Q2_0 (0,55 GB) y PTQ1_0 (0,43 GB); la calidad es idéntica y cambia el motor que los soporta.
- **Hereda Qwen3.5-2B**: arquitectura híbrida de 24 capas (18 lineales + 6 de atención completa) y 262K de contexto, con visión opcional mediante mmproj Q8_0 o BF16.
- **Eficiente en CPU**: en `ia.local` (2 hilos, KV Q8, repack) rindió ~99 t/s de prefill y ~24 t/s de generación, competitivo con Qwen3.5-0.8B/MiniCPM5-1B en velocidad.
- **No fiable para autonomía**: 16/32 estricto en la batería local, 14/15 en herramientas simuladas pero fallos reales de contenido y verificación con Hermes.

## Detalle técnico

| | |
|---|---|
| Capas | 24: 18 de atención lineal + 6 de atención completa (3:1); LM ternario con embeddings atados |
| Contexto extendido | no aplica; el nativo ya es 262K |
| Frameworks de inferencia | llama.cpp con fork PrismML para PQ2_0 (y PTQ1_0 en builds antiguos), llama.cpp upstream para Q2_0, ik_llama.cpp para PQ2_0 |

## Resumen esquemático de benchmarks

No hay benchmarks de vendor publicados en la ficha; las mediciones locales de `ia.local` (3 vCPU Intel i3-8109U, 9,7 GiB, sin GPU) son:

| Prueba | Resultado |
|---|---|
| llama-bench (ik, PQ2_0, 2 hilos, KV q8, repack) | 99,1 t/s pp512 / **23,9 t/s** tg128 |
| llama-bench (ik, 3 hilos) | 83,2 / 24,2 t/s |
| Batería de 32 preguntas en español | **16/32** estricto (14-16/32 por semilla) |
| Herramientas simuladas | 14/15 (eligió la tools correcta; fallo al transformar `precio.txt` → `price.txt`) |
| Aguja sintética ~2K / ~8K / ~16K | 3/3 en las tres; primer token 20 s / 97 s / 223-228 s |
| Hermes real (3 tareas) | 1/3 correcta; inventó datos de un archivo y agotó iteraciones en otra |

Lectura rápida: el truco ternario funciona y el modelo es rápido en CPU, pero la calidad y la fiabilidad de herramientas están por debajo de modelos del mismo tamaño ya instalados en `ia.local` (MiniCPM5-2B, Qwen3.5-2B, LFM3-1.7B). Solo tiene sentido como experimento supervisado, no como agente autónomo.

## Configuración recomendada

- **Motor**: `ik_llama.cpp` (`5975424`) con **PQ2_0**, 2 hilos, `--run-time-repack`, KV `q8_0`; `Q2_0` funciona con llama.cpp upstream (b12503) pero rinde algo menos.
- **Contexto**: se arrancó con 65.536 pero no se llenó; las pruebas de contexto ocupado real solo llegan a ~8K con tiempos altos.
- **Uso**: herramientas de solo lectura o acciones reversibles con validación externa; no delegar escritura ni decisiones sin comprobación.

```bash
# Perfil de ia.local (histórico)
llama-server -m Ternary-Bonsai-2-2B-PQ2_0.gguf \
  --threads 2 -c 65536 -ctk q8_0 -ctv q8_0 -rtr --jinja --port 8080
```

Notas: `Q2_0` con ik emitió un aviso `hadamard_u != hadamard_g`; falta validar esa combinación. No se conserva en disco.

Sources:
- [prism-ml/Ternary-Bonsai-2-2B-gguf en Hugging Face](https://huggingface.co/prism-ml/Ternary-Bonsai-2-2B-gguf)
- [Notas de ia.local sobre modelos pequeños y Bonsai 2 2B](https://github.com/developer-iperez/ia-lab/blob/main/docs/IA-LOCAL-BONSAI2.md)
- [Evaluación de Bonsai 2 2B en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-bonsai2-evaluacion-20261118/INFORME.md)
