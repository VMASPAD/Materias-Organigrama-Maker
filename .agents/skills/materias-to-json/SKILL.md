---
name: materias-to-json
description: Convert plain-text subject/course lists into React Flow-compatible JSON for the Materias Organigrama Maker. Use when the user provides a list of university subjects with prerequisites, semesters, and types, and wants to generate a visual diagram. Triggers on "materias", "organigrama", "subjects", "curriculum", "correlativas", "plan de estudio".
---

# Materias to JSON Converter

## Purpose

This skill converts plain-text representations of university curricula (subjects, prerequisites, semesters) into a structured JSON file that is directly importable into the **Materias Organigrama Maker** editor (a React Flow-based diagram tool).

## When to Use

- The user provides a list of subjects/courses for a university faculty
- The user mentions "materias", "organigrama", "plan de estudio", "correlativas", "curriculum"
- The user wants to visualize a curriculum/prerequisites diagram
- The user has an unstructured list of courses and wants a structured output

## Input Format

The user may provide subjects in any of these formats:

### Format 1: Grouped by semester
```
Cuatrimestre 1:
- Matemática I (MAT101, obligatoria)
- Introducción a la Programación (PROG101, obligatoria)

Cuatrimestre 2:
- Matemática II (MAT201, obligatoria) [requiere: Matemática I]
- Algoritmos y Estructuras de Datos (PROG201, obligatoria) [requiere: Introducción a la Programación]
```

### Format 2: Flat list with metadata
```
Matemática I | Cuatrimestre 1 | Obligatoria | MAT101
Álgebra Lineal | Cuatrimestre 1 | Obligatoria | ALG101
Matemática II | Cuatrimestre 2 | Obligatoria | MAT201 | Requiere: Matemática I
Análisis Numérico | Cuatrimestre 3 | Electiva | AN301 | Requiere: Matemática II, Álgebra Lineal
```

### Format 3: Free text
The user may describe subjects in natural language. Parse out the subject name, semester, type, code, and prerequisites.

## Output Format

Generate a JSON object with this exact structure:

```json
{
  "nodes": [
    {
      "id": "mat-101",
      "type": "subject",
      "position": { "x": 0, "y": 0 },
      "data": {
        "label": "Matemática I",
        "semester": 1,
        "type": "obligatoria",
        "notes": "",
        "code": "MAT101"
      }
    }
  ],
  "edges": [
    {
      "id": "e-mat101-mat201",
      "source": "mat-101",
      "target": "mat-201",
      "type": "smoothstep",
      "animated": true
    }
  ]
}
```

## Field Specifications

### Node fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | ✅ | Unique ID. Use sanitized version of code or name (lowercase, hyphens). Example: `"mat-101"`, `"intro-prog"` |
| `type` | `"subject"` | ✅ | Always `"subject"` for course nodes |
| `position` | `{x, y}` | ✅ | Position on canvas. Use the layout algorithm below |
| `data.label` | string | ✅ | Full subject name |
| `data.semester` | number (1-10) | ✅ | Semester/quarter number |
| `data.type` | `"obligatoria"` \| `"electiva"` \| `"optativa"` | ✅ | Subject classification |
| `data.notes` | string | ❌ | Optional notes. Default: `""` |
| `data.code` | string | ❌ | Subject code. Default: `""` |

### Edge fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | ✅ | Unique edge ID. Format: `"e-{sourceId}-{targetId}"` |
| `source` | string | ✅ | ID of prerequisite subject |
| `target` | string | ✅ | ID of dependent subject |
| `type` | `"smoothstep"` | ✅ | Always `"smoothstep"` |
| `animated` | `true` | ✅ | Always `true` |

## Position Layout Algorithm

Arrange nodes in a grid based on semester:

```
For each semester (column or row):
  x = (semester - 1) * 300
  For each subject in semester (index i):
    y = i * 180

Node position = { x, y }
```

This creates a left-to-right flow where each semester is a column. The editor has an auto-layout feature that will refine positions, so approximate placement is fine.

## Step-by-Step Process

1. **Parse** the user's input to extract subjects with their metadata:
   - Name (label)
   - Semester number
   - Type (obligatoria/electiva/optativa)
   - Code (if provided)
   - Prerequisites (references to other subjects)

2. **Generate IDs** for each subject:
   - Use the code if available (e.g., `"mat-101"`)
   - Otherwise, create from the name (e.g., `"matematica-i"`)
   - Ensure all IDs are unique

3. **Create nodes** with positions arranged by semester

4. **Create edges** for each prerequisite relationship:
   - The **source** is the prerequisite (the subject that must be taken first)
   - The **target** is the dependent subject

5. **Validate** the JSON:
   - All edge source/target IDs must reference existing node IDs
   - No duplicate IDs
   - All required fields present

6. **Output** the complete JSON

## Type Mapping

If the user provides types in different languages or formats, map them:

| Input | Maps to |
|-------|---------|
| obligatoria, required, mandatory, troncal | `"obligatoria"` |
| electiva, elective, optativa de carrera | `"electiva"` |
| optativa, optional, libre, complementaria | `"optativa"` |

## Notes for AI Agents

- If the user doesn't specify a subject type, default to `"obligatoria"`
- If the user doesn't specify a semester, try to infer from prerequisites (prerequisite subjects come in earlier semesters). If impossible, set semester to `1`
- If the user doesn't provide codes, leave the `code` field as an empty string `""`
- Always include `animated: true` on edges
- Always use `type: "smoothstep"` for edges
- The JSON should be saved as a `.json` file or provided as a code block
- Tell the user they can import the JSON directly into the editor at `/editor` using the "Importar" button

## Example

**User input:**
```
Plan de Ingeniería en Sistemas:

1er cuatrimestre:
- Matemática I (obligatoria)
- Introducción a la Programación (obligatoria)
- Física I (obligatoria)

2do cuatrimestre:
- Matemática II (obligatoria, requiere: Matemática I)
- Algoritmos (obligatoria, requiere: Introducción a la Programación)
- Física II (obligatoria, requiere: Física I)

3er cuatrimestre:
- Probabilidad y Estadística (obligatoria, requiere: Matemática II)
- Programación Orientada a Objetos (obligatoria, requiere: Algoritmos)
```

**Expected output:**
```json
{
  "nodes": [
    { "id": "matematica-i", "type": "subject", "position": { "x": 0, "y": 0 }, "data": { "label": "Matemática I", "semester": 1, "type": "obligatoria", "notes": "", "code": "" } },
    { "id": "intro-programacion", "type": "subject", "position": { "x": 0, "y": 180 }, "data": { "label": "Introducción a la Programación", "semester": 1, "type": "obligatoria", "notes": "", "code": "" } },
    { "id": "fisica-i", "type": "subject", "position": { "x": 0, "y": 360 }, "data": { "label": "Física I", "semester": 1, "type": "obligatoria", "notes": "", "code": "" } },
    { "id": "matematica-ii", "type": "subject", "position": { "x": 300, "y": 0 }, "data": { "label": "Matemática II", "semester": 2, "type": "obligatoria", "notes": "", "code": "" } },
    { "id": "algoritmos", "type": "subject", "position": { "x": 300, "y": 180 }, "data": { "label": "Algoritmos", "semester": 2, "type": "obligatoria", "notes": "", "code": "" } },
    { "id": "fisica-ii", "type": "subject", "position": { "x": 300, "y": 360 }, "data": { "label": "Física II", "semester": 2, "type": "obligatoria", "notes": "", "code": "" } },
    { "id": "probabilidad", "type": "subject", "position": { "x": 600, "y": 0 }, "data": { "label": "Probabilidad y Estadística", "semester": 3, "type": "obligatoria", "notes": "", "code": "" } },
    { "id": "poo", "type": "subject", "position": { "x": 600, "y": 180 }, "data": { "label": "Programación Orientada a Objetos", "semester": 3, "type": "obligatoria", "notes": "", "code": "" } }
  ],
  "edges": [
    { "id": "e-matematica-i-matematica-ii", "source": "matematica-i", "target": "matematica-ii", "type": "smoothstep", "animated": true },
    { "id": "e-intro-programacion-algoritmos", "source": "intro-programacion", "target": "algoritmos", "type": "smoothstep", "animated": true },
    { "id": "e-fisica-i-fisica-ii", "source": "fisica-i", "target": "fisica-ii", "type": "smoothstep", "animated": true },
    { "id": "e-matematica-ii-probabilidad", "source": "matematica-ii", "target": "probabilidad", "type": "smoothstep", "animated": true },
    { "id": "e-algoritmos-poo", "source": "algoritmos", "target": "poo", "type": "smoothstep", "animated": true }
  ]
}
```
