"use client";

import { useRef } from "react";
import type { Node, Edge } from "@xyflow/react";

interface ToolbarProps {
  onAddSubject: () => void;
  onAddNote: () => void;
  onAutoLayout: (direction: "TB" | "LR") => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onExportPDF: () => void;
  onExportJSON: () => void;
  onImportJSON: (json: string) => void;
  onClear: () => void;
  onFitView: () => void;
}

export default function Toolbar({
  onAddSubject,
  onAddNote,
  onAutoLayout,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onExportPDF,
  onExportJSON,
  onImportJSON,
  onClear,
  onFitView,
}: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result;
      if (typeof text === "string") {
        onImportJSON(text);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="editor-toolbar">
      {/* Add nodes */}
      <button
        id="add-subject-btn"
        className="toolbar-btn primary"
        onClick={onAddSubject}
        title="Agregar materia"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Materia
      </button>
      <button
        id="add-note-btn"
        className="toolbar-btn"
        onClick={onAddNote}
        title="Agregar nota"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
        Nota
      </button>

      <div className="toolbar-divider" />

      {/* Layout */}
      <button
        id="layout-tb-btn"
        className="toolbar-btn"
        onClick={() => onAutoLayout("TB")}
        title="Auto-layout vertical"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 3v18M3 9l9-6 9 6" />
        </svg>
        Vertical
      </button>
      <button
        id="layout-lr-btn"
        className="toolbar-btn"
        onClick={() => onAutoLayout("LR")}
        title="Auto-layout horizontal"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 12h18M9 3l-6 9 6 9" />
        </svg>
        Horizontal
      </button>
      <button
        id="fit-view-btn"
        className="toolbar-btn"
        onClick={onFitView}
        title="Ajustar vista"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </button>

      <div className="toolbar-divider" />

      {/* Undo/Redo */}
      <button
        id="undo-btn"
        className="toolbar-btn"
        onClick={onUndo}
        disabled={!canUndo}
        title="Deshacer (Ctrl+Z)"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <polyline points="1 4 1 10 7 10" />
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
        </svg>
      </button>
      <button
        id="redo-btn"
        className="toolbar-btn"
        onClick={onRedo}
        disabled={!canRedo}
        title="Rehacer (Ctrl+Y)"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <polyline points="23 4 23 10 17 10" />
          <path d="M20.49 15a9 9 0 1 1-2.13-9.36L23 10" />
        </svg>
      </button>

      <div className="toolbar-divider" />

      {/* Export/Import */}
      <button
        id="export-pdf-btn"
        className="toolbar-btn"
        onClick={onExportPDF}
        title="Exportar a PDF"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <polyline points="9 15 12 18 15 15" />
        </svg>
        PDF
      </button>
      <button
        id="export-json-btn"
        className="toolbar-btn"
        onClick={onExportJSON}
        title="Exportar JSON"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        JSON
      </button>
      <button
        id="import-json-btn"
        className="toolbar-btn"
        onClick={handleImport}
        title="Importar JSON"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        Importar
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="toolbar-divider" />

      {/* Clear */}
      <button
        id="clear-btn"
        className="toolbar-btn"
        onClick={() => {
          if (confirm("¿Estás seguro de borrar todo el diagrama?")) {
            onClear();
          }
        }}
        title="Limpiar todo"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  );
}
