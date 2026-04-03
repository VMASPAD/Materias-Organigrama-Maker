"use client";

import { useCallback } from "react";
import type { Node } from "@xyflow/react";

interface SidebarProps {
  selectedNode: Node | null;
  onUpdateNodeData: (id: string, field: string, value: string | number) => void;
  onDeleteNode: (id: string) => void;
}

export default function Sidebar({ selectedNode, onUpdateNodeData, onDeleteNode }: SidebarProps) {
  const isSubject = selectedNode?.type === "subject";
  const isNote = selectedNode?.type === "note";
  const data = selectedNode?.data as Record<string, unknown> | undefined;

  const handleDragStart = useCallback(
    (e: React.DragEvent, type: string) => {
      e.dataTransfer.setData("application/reactflow", type);
      e.dataTransfer.effectAllowed = "move";
    },
    []
  );

  return (
    <div className="editor-sidebar">
      {/* Drag-and-drop palette */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Agregar nodos</div>
        <div
          className="drag-item"
          draggable
          onDragStart={(e) => handleDragStart(e, "subject")}
        >
          <div
            className="w-3 h-3 rounded-sm flex-shrink-0"
            style={{ background: "var(--accent)" }}
          />
          Materia
        </div>
        <div
          className="drag-item"
          draggable
          onDragStart={(e) => handleDragStart(e, "note")}
        >
          <div
            className="w-3 h-3 rounded-sm flex-shrink-0"
            style={{ background: "var(--accent-dark)" }}
          />
          Nota
        </div>
      </div>

      {/* Detail panel */}
      {selectedNode && (
        <div className="sidebar-section">
          <div className="sidebar-section-title">
            {isSubject ? "Detalles de materia" : isNote ? "Detalles de nota" : "Nodo seleccionado"}
          </div>

          {isSubject && (
            <>
              <div className="detail-field">
                <label htmlFor="detail-label">Nombre</label>
                <input
                  id="detail-label"
                  value={(data?.label as string) ?? ""}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, "label", e.target.value)
                  }
                  placeholder="Nombre de la materia..."
                />
              </div>

              <div className="detail-field">
                <label htmlFor="detail-code">Código</label>
                <input
                  id="detail-code"
                  value={(data?.code as string) ?? ""}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, "code", e.target.value)
                  }
                  placeholder="Ej: MAT101"
                />
              </div>

              <div className="detail-field">
                <label htmlFor="detail-semester">Cuatrimestre</label>
                <select
                  id="detail-semester"
                  value={(data?.semester as number) ?? 0}
                  onChange={(e) =>
                    onUpdateNodeData(
                      selectedNode.id,
                      "semester",
                      parseInt(e.target.value)
                    )
                  }
                >
                  <option value={0}>Sin asignar</option>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      Cuatrimestre {n}
                    </option>
                  ))}
                </select>
              </div>

              <div className="detail-field">
                <label htmlFor="detail-type">Tipo</label>
                <select
                  id="detail-type"
                  value={(data?.type as string) ?? "obligatoria"}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, "type", e.target.value)
                  }
                >
                  <option value="obligatoria">Obligatoria</option>
                  <option value="electiva">Electiva</option>
                  <option value="optativa">Optativa</option>
                </select>
              </div>

              <div className="detail-field">
                <label htmlFor="detail-notes">Notas</label>
                <textarea
                  id="detail-notes"
                  value={(data?.notes as string) ?? ""}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, "notes", e.target.value)
                  }
                  placeholder="Agregar notas sobre esta materia..."
                  rows={4}
                  style={{ resize: "vertical" }}
                />
              </div>
            </>
          )}

          {isNote && (
            <div className="detail-field">
              <label htmlFor="detail-note-text">Texto</label>
              <textarea
                id="detail-note-text"
                value={(data?.text as string) ?? ""}
                onChange={(e) =>
                  onUpdateNodeData(selectedNode.id, "text", e.target.value)
                }
                placeholder="Escribí una nota..."
                rows={6}
                style={{ resize: "vertical" }}
              />
            </div>
          )}

          <button
            className="toolbar-btn w-full justify-center mt-2"
            onClick={() => {
              if (
                confirm("¿Eliminar este nodo?")
              ) {
                onDeleteNode(selectedNode.id);
              }
            }}
            style={{ color: "#ef4444" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            Eliminar nodo
          </button>
        </div>
      )}

      {!selectedNode && (
        <div className="sidebar-section">
          <div className="sidebar-section-title">Instrucciones</div>
          <div className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            <p className="mb-3">
              <strong style={{ color: "var(--text-secondary)" }}>Arrastrá</strong> los nodos
              desde arriba al canvas, o usá los botones de la barra.
            </p>
            <p className="mb-3">
              <strong style={{ color: "var(--text-secondary)" }}>Conectá</strong> materias
              arrastrando desde un punto de conexión a otro.
            </p>
            <p className="mb-3">
              <strong style={{ color: "var(--text-secondary)" }}>Seleccioná</strong> un nodo
              para editar sus detalles aquí.
            </p>
            <p>
              <strong style={{ color: "var(--text-secondary)" }}>Ctrl+Z / Ctrl+Y</strong> para
              deshacer / rehacer.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
