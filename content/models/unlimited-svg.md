---
title: Unlimited-SVG
description: "Modelo multimodal de Baidu (baidu/Unlimited-SVG) que redibuja una imagen como SVG editable, basado en DeepSeek-OCR y con un LM MoE de ~3,34B y ~0,5B activos."
tags:
  - modelos
  - moe
  - multimodal
  - instalado
---

Modelo multimodal de [Baidu](https://huggingface.co/baidu/Unlimited-SVG) publicado en [baidu/Unlimited-SVG](https://huggingface.co/baidu/Unlimited-SVG) (MIT, informe técnico [arXiv 2612.24780](https://arxiv.org/abs/2612.24780)). No es un chat generalista: toma una imagen y genera un **SVG editable y estructurado** de hasta 30.000 tokens, usando el encoder de [DeepSeek-OCR](https://huggingface.co/deepseek-ai/DeepSeek-OCR) para comprimir la imagen (2048×2048 → 1.024 tokens visuales) y un LM MoE pequeño para generar el SVG.

> [!abstract] De un vistazo
> **Parámetros:** ~3,34B totales, ~0,5B activos por token (MoE de 12 capas, 64 expertos + 2 compartidos, 6 activos/token)
> **Contexto:** 32.768 tokens (entrada ~1.060 tokens visuales; salida hasta 30.000 tokens de SVG)
> **Modalidad:** imagen → texto (SVG); DeepEncoder + LM
> **Licencia:** MIT

> **Estado en ia-lab (2026-12-18):** instalado en `/datos2/ia/llama.cpp/models/Unlimited-SVG/` (Q8_0 2,91 GiB + mmproj BF16 0,81 GiB). Requiere un **build parcheado propio** de llama.cpp: `v1.2.0` y el master del 18-dic fallan con `unknown projector type: unlimitedsvg`. Se lanza desde la WebUI (`scripts/svg-web.sh` en el puerto 8098) o con `scripts/svg.sh`.

## Highlights

- **Imagen → SVG vectorial editable**: produce paths, grupos, textos, gradientes, patrones y filtros SVG válidos, no una descripción textual de la imagen. Las pruebas locales generaron SVG de 712 B a 30 KB con XML válido en 6/6 imágenes.
- **Basado en DeepSeek-OCR**: DeepEncoder comprime una vista global de 2048×2048 en 1.024 tokens visuales (sin tiling) y un LM MoE de 12 capas decodifica el SVG token a token.
- **Ventana de salida enorme**: hasta 30.000 tokens de SVG con `-c 32768 -n 30000`, suficiente para planos, gráficos y escenas complejas.
- **Calidad escalable con la temperatura**: `0-0.3` para diagramas, gráficos, CAD y UI; `0.5-0.8` para fotos, paisajes y pinturas (con `temp 0` una pintura entró en bucle de ceros y no cerró `</svg>`).
- **Cabe en 8 GB**: Q8_0 + mmproj BF16 en GPU con KV Q8 y Flash Attention; el perfil rápido deja ~886 MiB libres y decodifica a 285-354 t/s.

## Detalle técnico

| | |
|---|---|
| Capas | LM MoE de 12 capas (hidden 1.280, 10 cabezas, 64 expertos + 2 compartidos, 6 activos/token) + DeepEncoder de 1.024 tokens visuales |
| Contexto extendido | no aplica; 32K nativos y hasta 30K tokens de SVG de salida |
| Frameworks de inferencia | llama.cpp parcheado (commit `ce94c097` + `llama.cpp-unlimited-svg.patch`), Transformers (`trust_remote_code`), vLLM/SGLang (según el repositorio original) |

La cuantización Q8_0 de `Xylolabs/Unlimited-SVG-GGUF` tiene KL 0,0025 y 96,9 % de top-1 frente a BF16 (8/8 SVG válidos). Para 8 GB no se probaron cuants menores.

## Resumen esquemático de benchmarks

No hay benchmarks de LLM estándar; la evaluación local mide validez del SVG, PSNR y SSIM frente a la imagen de origen y la métrica oficial de Unlimited-SVG-Bench:

| Imagen | Temp | Tokens gen. | Pared | Decode | PSNR / SSIM | SVG |
|---|---:|---:|---:|---:|---|---|
| Geometría sintética | 0 | 265 | 2,65 s | 354,3 t/s | 21,28 / 0,9785 | 712 B válido |
| Gráfico con texto | 0 | 470 | 3,09 s | 349,6 t/s | 21,31 / 0,9752 | 1.463 B, 9 `<text>` correctos |
| Tarjeta UI | 0 | 742 | 3,91 s | 345,4 t/s | 22,26 / 0,9485 | 1.864 B válido |
| Plano CAD (`design-015`) | 0 | 4.426 | 15,40 s | 326,5 t/s | 21,40 / 0,6896 (oficial 21,60 / 0,6982) | 12.248 B, 22 textos |
| Paisaje (`nature-027`) | 0,6 | 12.651 | 46,24 s | 285,2 t/s | 12,80 / 0,2787 (oficial 13,84 / 0,2907) | 30.203 B válido |
| Pintura (`art-075`) | 0,6 | 10.071 | 35,71 s | 298,3 t/s | 16,91 / 0,5497 (oficial 17,92 / 0,5747) | 24.824 B válido |

Lectura rápida: en diagramas, gráficos, UI y planos técnicos reproduce estructura y texto con fidelidad alta; en fotografías y pinturas el resultado es una aproximación estilizada (SSIM bajo), aunque el SVG es válido y editable. El perfil Q8_0/KV-q8_0 coincide en calidad con la referencia oficial; KV f16 + CPU da SSIM casi idéntico (21,39 / 0,6934 en el plano) pero tarda 42,8 s frente a 15,4 s.

## Configuración recomendada

| Perfil | Pesos / KV / mmproj | Flags clave | Pico VRAM | Encode visual | Decode |
|---|---|---|---:|---:|---:|
| **Recomendado** | Q8_0 / q8_0 / BF16 GPU | `-fa on -ctk q8_0 -ctv q8_0 --mmproj-offload -c 32768 -n 30000 -ngl 99 -t 12` | 7.265 MiB | ~1,6 s | 285-354 t/s |
| Máxima precisión | Q8_0 / f16 / BF16 CPU | `-fa off --no-mmproj-offload` | 5.693 MiB | ~26,5 s | ~330 t/s |
| KV f16 + mmproj GPU | Q8_0 / f16 / BF16 GPU | — | OOM | — | Falla al reservar el grafo de visión |

- **Temperatura**: `0-0.3` para diagramas, gráficos, CAD y UI; `0.5-0.8` para fotos, paisajes y pinturas.
- **Preprocesado obligatorio** (`scripts/svg_prep.py`): aplanar alfa sobre blanco, centrar en lienzo 2048×2048 gris (127,127,127) con `ImageOps.pad(bicubic)` sin tiling, y prompt `" SVG:"` (con espacio inicial; el CLI añade `<image>` delante).
- **Interfaz**: `scripts/svg-web.sh` levanta `apps/usvg-web` en <http://127.0.0.1:8098/> con comparación origen/SVG y descargas; también existe `scripts/svg.sh <imagen> [salida.svg] [temp]`.
- **Servidor**: `llama-server` acepta la imagen como `image_url` en `/v1/chat/completions` con `--jinja --parallel 1 --no-webui`; `-ctv q8_0` exige `-fa on`.

```bash
# Perfil rápido con llama-server parcheado (API OpenAI)
llama-server -m /datos2/ia/llama.cpp/models/Unlimited-SVG/Unlimited-SVG-Q8_0.gguf \
  --mmproj /datos2/ia/llama.cpp/models/Unlimited-SVG/mmproj-Unlimited-SVG-BF16.gguf \
  --mmproj-offload -fa on -ctk q8_0 -ctv q8_0 -c 32768 -n 30000 \
  -ngl 99 -t 12 --jinja --parallel 1 --no-webui --port 8097

# CLI con el build parcheado
llama-mtmd-cli -m Unlimited-SVG-Q8_0.gguf --mmproj mmproj-Unlimited-SVG-BF16.gguf \
  --mmproj-offload -fa on -ctk q8_0 -ctv q8_0 -c 32768 -n 30000 -ngl 99 -t 12 \
  --chat-template deepseek-ocr --image imagen.png --prompt " SVG:"
```

Notas: el modelo no aparece en la lista de «Modelos de lenguaje» de la TUI/menú (`list_model_files` lo excluye, igual que Unlimited-OCR) porque necesita el proyector y el motor parcheados. No usar `llama-server` stock ni los builds `v1.2.0`/master sin el parche.

Sources:
- [baidu/Unlimited-SVG en Hugging Face](https://huggingface.co/baidu/Unlimited-SVG)
- [Xylolabs/Unlimited-SVG-GGUF (cuantizaciones y parche)](https://huggingface.co/Xylolabs/Unlimited-SVG-GGUF)
- [Informe técnico (arXiv 2612.24780)](https://arxiv.org/abs/2612.24780)
- [Informe de Unlimited-SVG en ia-lab](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/unlimited-svg-20261218/INFORME.md)
