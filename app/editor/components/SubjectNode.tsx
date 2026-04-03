"use client";

import { memo, useCallback } from "react";
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";

export type SubjectNodeData = {
  label: string;
  semester?: number;
  type?: "obligatoria" | "electiva" | "optativa";
  notes?: string;
  code?: string;
};

export type SubjectNodeType = Node<SubjectNodeData, "subject">;

const SEMESTER_COLORS: Record<number, string> = {
  1: "var(--sem-1)",
  2: "var(--sem-2)",
  3: "var(--sem-3)",
  4: "var(--sem-4)",
  5: "var(--sem-5)",
  6: "var(--sem-6)",
  7: "var(--sem-7)",
  8: "var(--sem-8)",
  9: "var(--sem-9)",
  10: "var(--sem-10)",
};

const TYPE_COLORS: Record<string, string> = {
  obligatoria: "var(--type-obligatoria)",
  electiva: "var(--type-electiva)",
  optativa: "var(--type-optativa)",
};

const TYPE_LABELS: Record<string, string> = {
  obligatoria: "OBL",
  electiva: "ELE",
  optativa: "OPT",
};

function SubjectNode({ data, selected, id }: NodeProps<SubjectNodeType>) {
  const semColor = SEMESTER_COLORS[data.semester ?? 0] ?? "var(--text-muted)";
  const typeColor = TYPE_COLORS[data.type ?? ""] ?? "var(--text-muted)";
  const typeLabel = TYPE_LABELS[data.type ?? ""] ?? "";

  const handleLabelChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      // We dispatch a custom event that the parent will listen to
      const event = new CustomEvent("node-data-update", {
        detail: { id, field: "label", value: e.target.value },
        bubbles: true,
      });
      e.target.dispatchEvent(event);
    },
    [id]
  );

  const handleNotesChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const event = new CustomEvent("node-data-update", {
        detail: { id, field: "notes", value: e.target.value },
        bubbles: true,
      });
      e.target.dispatchEvent(event);
    },
    [id]
  );

  return (
    <>
      <Handle type="target" position={Position.Top} />
      <div
        className={`subject-node ${selected ? "selected" : ""}`}
        style={{ borderTopColor: semColor, borderTopWidth: "3px" }}
      >
        <div className="subject-node-header">
          {data.semester && (
            <span
              className="subject-node-badge"
              style={{
                background: `${semColor}18`,
                color: semColor,
                border: `1px solid ${semColor}40`,
              }}
            >
              C{data.semester}
            </span>
          )}
          {typeLabel && (
            <span
              className="subject-node-badge"
              style={{
                background: `${typeColor}18`,
                color: typeColor,
                border: `1px solid ${typeColor}40`,
              }}
            >
              {typeLabel}
            </span>
          )}
          {data.code && (
            <span
              className="subject-node-badge"
              style={{
                background: "var(--bg-tertiary)",
                color: "var(--text-muted)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              {data.code}
            </span>
          )}
        </div>
        <div className="subject-node-title">
          <input
            className="nodrag"
            value={data.label}
            onChange={handleLabelChange}
            placeholder="Nombre de la materia..."
          />
        </div>
        <div className="subject-node-notes">
          <textarea
            className="nodrag"
            value={data.notes ?? ""}
            onChange={handleNotesChange}
            placeholder="Agregar notas..."
            rows={2}
          />
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </>
  );
}

export default memo(SubjectNode);
