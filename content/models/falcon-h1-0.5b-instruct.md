---
title: Falcon-H1-0.5B-Instruct
description: "Modelo instructivo de la familia Falcon-H1 (TII), publicado como tiiuae/Falcon-H1-0.5B-Instruct. Híbrido Mamba + transformer de ~0,5B, solo inglés y 16K de contexto."
tags:
  - modelos
  - hibrido
  - solo-texto
  - descartado
---

Modelo instructivo de la familia [Falcon-H1](https://huggingface.co/tiiuae/Falcon-H1-0.5B-Instruct) (Technology Innovation Institute), publicado como [tiiuae/Falcon-H1-0.5B-Instruct](https://huggingface.co/tiiuae/Falcon-H1-0.5B-Instruct). Es un híbrido de Transformer + Mamba de ~0,5B, pensado para inferencia eficiente y contextos medios.

> [!abstract] De un vistazo
> **Parámetros:** ~0,5B (521,4M reportados por el GGUF Q4_K_M con embeddings)
> **Contexto:** 16.384 tokens (16K en config)
> **Modalidad:** solo texto; inglés
> **Licencia:** Falcon LLM License (`license: other`)

> **Estado en ia-lab (2026-12-12):** probado en la VM `ia.local` (CPU) con llama.cpp nativo; **descartado**. Se queda en 1/27 y alucina comandos en el resumen; además ik_llama.cpp no soporta `falcon-h1`.

## Highlights

- **Híbrido Transformer + Mamba**: 36 capas con atención GQA 8Q/2KV y bloques Mamba; un enfoque distinto para pruebas de arquitectura.
- **Rápido en generación corta**: 37,1 t/s en CPU, superior a Qwen3.5-0.8B en tg128, aunque el prefill cae a 58,9 t/s a 2K.
- **Solo inglés**: no sirve para español ni para el tutor.
- **Requiere motor nativo**: `falcon-h1` no existe en ik_llama.cpp `5975424`; hubo que compilar llama.cpp `441c2309d` (1.1.1-dev, build 13205) en 7,3 min.
- **Calidad muy baja**: 1/27 en la batería, tools 0/3 y resumen que inventa comandos (`docker pull debian:13`, `docker run nginx`).

## Detalle técnico

| | |
|---|---|
| Capas | 36: bloques híbridos Transformer + Mamba; hidden 1.024; GQA 8Q/2KV |
| Contexto extendido | no aplica; 16K en config |
| Frameworks de inferencia | Transformers, vLLM, llama.cpp (arquitectura `falcon_h1`), MLX |

## Resumen esquemático de benchmarks

Sin tabla de vendor en la wiki; medición local de `ia.local` (2026-12-12) con llama.cpp nativo `441c2309d`, `Falcon-H1-0.5B-Instruct-Q4_K_M.gguf` (0,31 GB), 2 hilos, KV Q8 y repack:

| Prueba | Resultado |
|---|---|
| llama-bench | pp512 **94,6** / pp2048 **58,9** t/s; tg128 **37,1 t/s** |
| Batería de 27 casos | **1/27 estricto** (2/27 contenido), tools 0/3 |
| Resumen en español | 25,0 t/s, 40,2 s; alucina comandos y termina por longitud (`finish=length`) |

Lectura rápida: no compite en calidad ni en español; su interés es solo comparar una arquitectura Mamba híbrida en CPU. Granite-4.0-H-1B es la otra híbrida probada y, aun lenta, es bastante más fiable.

### Artificial Analysis

- **Sin entrada en Progress Index v1** en la consulta del 2026-12-19; no figura en las tablas de AA citadas por ia-lab.

## Configuración recomendada

- **Motor**: llama.cpp nativo con soporte `falcon_h1` (no ik); `--jinja`.
- **Sampling**: según ficha, `temperature=0.7, top_p=0.9` para instruct (no se afinó).
- **Uso**: descartado para `llama-fast`, tutor y resumen.

```bash
# Perfil de ia.local (llama.cpp nativo, CPU)
llama-server -m Falcon-H1-0.5B-Instruct-Q4_K_M.gguf --port 8080 \
  --threads 2 --threads-batch 2 -c 8192 -np 1 -ctk q8_0 -ctv q8_0 -rtr \
  --jinja --no-context-shift --reasoning off
```

Notas: no se conserva en `ia.local`.

Sources:
- [tiiuae/Falcon-H1-0.5B-Instruct en Hugging Face](https://huggingface.co/tiiuae/Falcon-H1-0.5B-Instruct)
- [Blog de Falcon-H1](https://falcon-lm.github.io/blog/falcon-h1/)
- [Informe de `llama-fast` en ia.local](https://github.com/developer-iperez/ia-lab/blob/main/results/agents/ia-local-llama-fast-20261211/INFORME.md)
