import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const ROOT = path.resolve("content");
const SKIP_DIRS = new Set(["templates", "private"]);

const ALLOWED_TAGS = new Set([
  "modelos",
  "herramientas",
  "agentes",
  "moe",
  "denso",
  "hibrido",
  "multimodal",
  "solo-texto",
  "contexto-largo",
  "instalado",
  "probado",
  "retirado",
  "descartado",
  "ahorro-de-tokens",
  "memoria",
  "contexto",
  "grafo",
  "claude",
  "opencode",
  "fundamentos",
  "extensiones",
  "guias",
  "mcp",
  "skills",
  "comandos",
  "subagentes",
  "configuracion",
]);

const STATUS = new Set(["instalado", "probado", "retirado", "descartado"]);
const ARCH = new Set(["moe", "denso", "hibrido"]);
const MODALITY = new Set(["multimodal", "solo-texto"]);

const errors = [];
const warnings = [];

function walk(dir, base = "") {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) {
      if (!SKIP_DIRS.has(name)) walk(full, path.join(base, name));
    } else if (name.endsWith(".md")) {
      check(path.join(base, name));
    }
  }
}

function check(rel) {
  const full = path.join(ROOT, rel);
  const text = fs.readFileSync(full, "utf8");
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!match) {
    errors.push(`${rel}: sin frontmatter`);
    return;
  }

  let fm;
  try {
    fm = YAML.parse(match[1]);
  } catch (e) {
    errors.push(`${rel}: frontmatter YAML inválido (${e.message})`);
    return;
  }

  const isRootIndex = rel === "index.md";
  const isIndex = path.basename(rel) === "index.md";
  const tags = Array.isArray(fm.tags) ? fm.tags : [];
  const description =
    typeof fm.description === "string" ? fm.description.trim() : "";

  if (!isRootIndex) {
    if (!description) errors.push(`${rel}: falta description`);
    else if (description.length > 260)
      errors.push(
        `${rel}: description demasiado larga (${description.length})`,
      );
    else if (description.endsWith(":"))
      errors.push(`${rel}: description termina en dos puntos`);
  }

  if (!isIndex && tags.length === 0) errors.push(`${rel}: falta tags`);
  if (tags.length !== new Set(tags).size)
    errors.push(`${rel}: etiquetas duplicadas`);

  for (const tag of tags) {
    if (!ALLOWED_TAGS.has(tag))
      errors.push(`${rel}: etiqueta desconocida "${tag}"`);
  }

  if (!isIndex) {
    if (rel.startsWith("models/") && !tags.includes("modelos"))
      errors.push(`${rel}: falta la etiqueta "modelos"`);
    if (rel.startsWith("tools/") && !tags.includes("herramientas"))
      errors.push(`${rel}: falta la etiqueta "herramientas"`);
    if (rel.startsWith("agentes/") && !tags.includes("agentes"))
      errors.push(`${rel}: falta la etiqueta "agentes"`);
  }

  if (rel.startsWith("models/") && !isIndex) {
    const status = tags.filter((t) => STATUS.has(t));
    const arch = tags.filter((t) => ARCH.has(t));
    const modality = tags.filter((t) => MODALITY.has(t));
    if (status.length !== 1)
      errors.push(
        `${rel}: debe tener exactamente una etiqueta de estado (${[...STATUS].join(", ")})`,
      );
    if (arch.length !== 1)
      errors.push(
        `${rel}: debe tener exactamente una etiqueta de arquitectura (${[...ARCH].join(", ")})`,
      );
    if (modality.length !== 1)
      errors.push(
        `${rel}: debe tener exactamente una etiqueta de modalidad (${[...MODALITY].join(", ")})`,
      );
    if (!text.includes("> [!abstract] De un vistazo"))
      errors.push(`${rel}: falta el bloque "De un vistazo"`);
    if (!text.includes("## Detalle técnico"))
      errors.push(`${rel}: falta la sección "Detalle técnico"`);
    if (text.includes("## Parámetros, contexto y tipo de inferencia"))
      errors.push(
        `${rel}: usa la sección antigua "Parámetros, contexto y tipo de inferencia"`,
      );
    const detail =
      /## Detalle técnico\n([\s\S]*?)(?=\n## |\Z)/.exec(text)?.[1] ?? "";
    for (const key of [
      "Parámetros",
      "Contexto nativo",
      "Modalidad",
      "Licencia",
    ]) {
      if (new RegExp(`^\\|\\s*${key}\\s*\\|`, "m").test(detail))
        errors.push(
          `${rel}: "${key}" duplicado en Detalle técnico (ya está en De un vistazo)`,
        );
    }
  }

  if (rel.startsWith("agentes/opencode/") && !tags.includes("opencode"))
    errors.push(`${rel}: falta la etiqueta "opencode"`);
  if (rel.startsWith("agentes/claude/") && !tags.includes("claude"))
    errors.push(`${rel}: falta la etiqueta "claude"`);
  if (rel.includes("/fundamentos/") && !tags.includes("fundamentos"))
    errors.push(`${rel}: falta la etiqueta "fundamentos"`);
  if (rel.includes("/extension/") && !tags.includes("extensiones"))
    errors.push(`${rel}: falta la etiqueta "extensiones"`);
  if (rel.includes("/guias/") && !tags.includes("guias"))
    errors.push(`${rel}: falta la etiqueta "guias"`);

  if (isIndex && !isRootIndex && description.length > 200) {
    warnings.push(
      `${rel}: description larga para un índice (${description.length})`,
    );
  }
}

function checkComparisonTable() {
  const indexPath = path.join(ROOT, "models/index.md");
  if (!fs.existsSync(indexPath)) {
    errors.push("models/index.md: no existe");
    return;
  }
  const text = fs.readFileSync(indexPath, "utf8");
  const section = /## Comparativa\n([\s\S]*?)(?=\n## |\Z)/.exec(text)?.[1];
  if (!section) {
    errors.push("models/index.md: falta la sección Comparativa");
    return;
  }

  const rows = section
    .split("\n")
    .filter(
      (line) =>
        line.startsWith("|") &&
        !/^\|\s*-+/.test(line) &&
        !/\|\s*Modelo\s*\|/.test(line),
    );
  const linked = new Set();
  for (const row of rows) {
    const match = /^\|\s*<a href="(?:\.\/)?([^"]+)"/.exec(row);
    if (!match) {
      errors.push(
        "models/index.md: fila de la comparativa sin enlace al modelo",
      );
      continue;
    }
    linked.add(match[1]);
  }

  const modelFiles = new Set(
    fs
      .readdirSync(path.join(ROOT, "models"))
      .filter((file) => file.endsWith(".md") && file !== "index.md")
      .map((file) => file.slice(0, -3)),
  );

  for (const slug of modelFiles) {
    if (!linked.has(slug))
      errors.push(`models/index.md: falta ${slug} en la comparativa`);
  }
  for (const slug of linked) {
    if (!modelFiles.has(slug))
      errors.push(`models/index.md: enlace a ${slug} sin ficha`);
  }
}

walk(ROOT);
checkComparisonTable();

if (warnings.length) {
  console.warn(`Avisos (${warnings.length}):`);
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length) {
  console.error(`Errores de contenido (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  "Contenido válido: descripciones, etiquetas y taxonomía correctas.",
);
