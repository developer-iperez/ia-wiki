---
title: IA wiki
---

Notas sobre **modelos LLM open source**, **agentes de codificación** y **herramientas** para trabajar con IA en local: fichas con benchmarks, configuración probada y guías prácticas.

## Empieza por aquí

- [[models/index|Modelos LLM open source]] 49 fichas con parámetros, contexto nativo, benchmarks y configuración recomendada para ejecución local.
- [[agentes/index|Agentes de codificación]] Claude Code, OpenCode y otros agentes autónomos: fundamentos, extensión y guías de uso.
- [[tools/index|Herramientas]] 9 utilidades para ahorrar tokens, comprimir contexto, medir el consumo y enrutar modelos.

## Lo último en ia-lab

- [[models/qwen4-35b-a3b|Qwen4-35B-A3B]] Strata 0.2.37 + DFlash2: 95,5 / 102,9 t/s @128K y perfil diario de 256K a 83,9 / 88,0 t/s; la variante Swift está en pruebas.
- [[models/cascade-3-30b-a3b|Cascade-3-30B-A3B]] nuevo: 55 t/s @128K y 47 @256K; alternativa de coding en texto con thinking (agent-real PASS 103 s).
- [[models/lfm3-1.7b|LFM3-1.7B]] DFlash2 + n-gramas: 268 t/s en prosa y 403 en código; 140 t/s @115K.
- [[models/ling-3.0-tiny|Ling-3.0-tiny]] 125 t/s @115K; `ngram-simple` 185 → 1.005 t/s al editar código; desplegado como `llama-advanced` en ia.local.
- [[models/gemma-4-e4b|Gemma-4-E4B]] MTP×3 a 62,5 t/s en 128K con KV f16 y 256K experimental con YaRN×2.
- [[models/unlimited-svg|Unlimited-SVG]] imagen → SVG editable a 285-354 t/s en 8 GB.
- [[models/qwen3.5-0.8b|Qwen3.5-0.8B]] 30,9 t/s en CPU; elegido para `llama-fast` en ia.local.
- [[models/qwen3.6-35b-a3b|Qwen3.6-35B-A3B]] y [[models/spark-x2.6-4b|Spark-X2.6-4B]] retirados para liberar espacio (23-dic); las fichas conservan las mediciones y perfiles.

## Fichas destacadas

- [[models/qwen3.5-4b|Qwen3.5-4B]] multimodal, 262K de contexto y una relación calidad/tamaño difícil de igualar.
- [[models/gemma-4-e4b|Gemma-4-E4B]] visión y audio nativos en un modelo compacto; instalado para respuestas directas.
- [[models/ling-3.0-tiny|Ling-3.0-tiny]] solo 1,3B activos y muy competitivo en contexto largo y agentes.
- [[models/minicpm5-1b|MiniCPM5-1B]] el modelo más rápido del inventario para agentes simples.
- [[models/granite-4.2-3b|Granite-4.2-3B]] 3B denso con razonamiento nativo y 128K de contexto.
- [[models/unlimited-svg|Unlimited-SVG]] convierte imágenes en SVG editable en local con solo ~3,3B de parámetros.

## Temas

[Modelos](tags/modelos) [Instalados](tags/instalado) [MoE](tags/moe) [Multimodal](tags/multimodal) [Contexto largo](tags/contexto-largo) [Herramientas](tags/herramientas) [Agentes](tags/agentes) [Todas las etiquetas](tags/)
