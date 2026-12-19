---
title: IA wiki
---

Notas sobre **modelos LLM open source**, **agentes de codificación** y **herramientas** para trabajar con IA en local: fichas con benchmarks, configuración probada y guías prácticas.

## Empieza por aquí

- [[models/index|Modelos LLM open source]] 48 fichas con parámetros, contexto nativo, benchmarks y configuración recomendada para ejecución local.
- [[agentes/index|Agentes de codificación]] Claude Code, OpenCode y otros agentes autónomos: fundamentos, extensión y guías de uso.
- [[tools/index|Herramientas]] 9 utilidades para ahorrar tokens, comprimir contexto, medir el consumo y enrutar modelos.

## Lo último en ia-lab

- [[models/qwen4-35b-a3b|Qwen4-35B-A3B]] 99,2 t/s a 128K y 94 t/s a 192K con Strata + IQ3_XXS; el techo de la wiki.
- [[models/gemma-4-e4b|Gemma-4-E4B]] MTP×3 a 62,5 t/s en 128K con KV f16 y 256K experimental con YaRN×2.
- [[models/spark-x2.6-4b|Spark-X2.6-4B]] DSpark×4: 53,2 t/s @82K en 96K KV-Q8 y hasta 104 t/s en 32K.
- [[models/unlimited-svg|Unlimited-SVG]] nuevo: imagen → SVG editable a 285-354 t/s en 8 GB.
- [[models/qwen3.5-0.8b|Qwen3.5-0.8B]] 30,9 t/s en CPU; elegido para `llama-fast` en ia.local.
- [[models/nanbeige4.3-3b|Nanbeige4.3-3B]] DFlash2 2,1-4,4× pero sin 128K; retirado.
- [[models/minicpm5-15b-a2.5b|MiniCPM5-15B-A2.5B]] 88,9 t/s en corto; retirado frente a Qwen4.

## Fichas destacadas

- [[models/qwen3.5-4b|Qwen3.5-4B]] multimodal, 262K de contexto y una relación calidad/tamaño difícil de igualar.
- [[models/gemma-4-e4b|Gemma-4-E4B]] visión y audio nativos en un modelo compacto; instalado para respuestas directas.
- [[models/ling-3.0-tiny|Ling-3.0-tiny]] solo 1,3B activos y muy competitivo en contexto largo y agentes.
- [[models/minicpm5-1b|MiniCPM5-1B]] el modelo más rápido del inventario para agentes simples.
- [[models/granite-4.2-3b|Granite-4.2-3B]] 3B denso con razonamiento nativo y 128K de contexto.
- [[models/unlimited-svg|Unlimited-SVG]] convierte imágenes en SVG editable en local con solo ~3,3B de parámetros.

## Temas

[Modelos](tags/modelos) [Instalados](tags/instalado) [MoE](tags/moe) [Multimodal](tags/multimodal) [Contexto largo](tags/contexto-largo) [Herramientas](tags/herramientas) [Agentes](tags/agentes) [Todas las etiquetas](tags/)
