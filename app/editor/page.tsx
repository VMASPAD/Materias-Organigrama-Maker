"use client";

import { useCallback, useEffect, useMemo, useState, useRef } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  useReactFlow,
  type NodeTypes,
  type Node,
} from "@xyflow/react";
import Link from "next/link";

import SubjectNode from "./components/SubjectNode";
import NoteNode from "./components/NoteNode";
import Toolbar from "./components/Toolbar";
import Sidebar from "./components/Sidebar";
import { useFlowState } from "./hooks/useFlowState";
import { getLayoutedElements } from "./utils/layoutUtils";
import { exportToPDF } from "./utils/pdfExport";

const nodeTypes: NodeTypes = {
  subject: SubjectNode,
  note: NoteNode,
};

let nodeIdCounter = 1;
function getNextId() {
  return `node-${Date.now()}-${nodeIdCounter++}`;
}

function EditorCanvas() {
  const {
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    undo,
    redo,
    canUndo,
    canRedo,
    exportJSON,
    importJSON,
    clearAll,
  } = useFlowState();

  const { fitView, screenToFlowPosition } = useReactFlow();
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // ---- Selection sync ----
  useEffect(() => {
    const sel = nodes.find((n) => n.selected);
    setSelectedNode(sel ?? null);
  }, [nodes]);

  // ---- Keyboard shortcuts ----
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        undo();
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === "y" || (e.shiftKey && e.key === "z"))) {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undo, redo]);

  // ---- Node data updates (from custom events) ----
  useEffect(() => {
    const handler = (e: Event) => {
      const ev = e as CustomEvent;
      const { id, field, value } = ev.detail;
      setNodes((nds) =>
        nds.map((n) =>
          n.id === id
            ? { ...n, data: { ...n.data, [field]: value } }
            : n
        )
      );
    };
    const el = containerRef.current;
    el?.addEventListener("node-data-update", handler);
    return () => el?.removeEventListener("node-data-update", handler);
  }, [setNodes]);

  // ---- Add nodes ----
  const addSubjectNode = useCallback(() => {
    const id = getNextId();
    const newNode: Node = {
      id,
      type: "subject",
      position: { x: 100 + Math.random() * 200, y: 100 + Math.random() * 200 },
      data: {
        label: "Nueva Materia",
        semester: 1,
        type: "obligatoria",
        notes: "",
        code: "",
      },
    };
    setNodes((nds) => [...nds, newNode]);
  }, [setNodes]);

  const addNoteNode = useCallback(() => {
    const id = getNextId();
    const newNode: Node = {
      id,
      type: "note",
      position: { x: 150 + Math.random() * 200, y: 150 + Math.random() * 200 },
      data: { text: "" },
    };
    setNodes((nds) => [...nds, newNode]);
  }, [setNodes]);

  // ---- Auto-layout ----
  const handleAutoLayout = useCallback(
    (direction: "TB" | "LR") => {
      const { nodes: layouted, edges: layoutedEdges } = getLayoutedElements(
        nodes,
        edges,
        { direction }
      );
      setNodes([...layouted]);
      setEdges([...layoutedEdges]);
      requestAnimationFrame(() => fitView({ duration: 400, padding: 0.15 }));
    },
    [nodes, edges, setNodes, setEdges, fitView]
  );

  // ---- Update node data from sidebar ----
  const handleUpdateNodeData = useCallback(
    (id: string, field: string, value: string | number) => {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === id
            ? { ...n, data: { ...n.data, [field]: value } }
            : n
        )
      );
    },
    [setNodes]
  );

  // ---- Delete node ----
  const handleDeleteNode = useCallback(
    (id: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
      setSelectedNode(null);
    },
    [setNodes, setEdges]
  );

  // ---- PDF export ----
  const handleExportPDF = useCallback(() => {
    exportToPDF(nodes, edges);
  }, [nodes, edges]);

  // ---- Drag-and-drop from sidebar ----
  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const type = e.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const position = screenToFlowPosition({
        x: e.clientX,
        y: e.clientY,
      });

      const id = getNextId();
      const newNode: Node =
        type === "subject"
          ? {
              id,
              type: "subject",
              position,
              data: {
                label: "Nueva Materia",
                semester: 1,
                type: "obligatoria",
                notes: "",
                code: "",
              },
            }
          : {
              id,
              type: "note",
              position,
              data: { text: "" },
            };

      setNodes((nds) => [...nds, newNode]);
    },
    [screenToFlowPosition, setNodes]
  );

  return (
    <div className="flex flex-col h-screen" ref={containerRef}>
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
            title="Volver al inicio"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-sm font-semibold" style={{ fontFamily: "var(--font-display)" }}>
            <span className="text-gradient">Organigrama</span>{" "}
            <span className="text-[var(--text-muted)]">Editor</span>
          </h1>
        </div>
        <div className="text-xs text-[var(--text-muted)]">
          {nodes.length} nodo{nodes.length !== 1 ? "s" : ""} · {edges.length} conexi{edges.length !== 1 ? "ones" : "ón"}
        </div>
      </div>

      {/* Toolbar */}
      <Toolbar
        onAddSubject={addSubjectNode}
        onAddNote={addNoteNode}
        onAutoLayout={handleAutoLayout}
        onUndo={undo}
        onRedo={redo}
        canUndo={canUndo}
        canRedo={canRedo}
        onExportPDF={handleExportPDF}
        onExportJSON={exportJSON}
        onImportJSON={importJSON}
        onClear={clearAll}
        onFitView={() => fitView({ duration: 400, padding: 0.15 })}
      />

      {/* Main area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Canvas */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            onDragOver={onDragOver}
            onDrop={onDrop}
            fitView
            defaultEdgeOptions={{
              type: "smoothstep",
              animated: true,
            }}
            connectionLineStyle={{ stroke: "var(--accent)", strokeWidth: 2 }}
            deleteKeyCode={["Backspace", "Delete"]}
            snapToGrid
            snapGrid={[16, 16]}
          >
            <Background
              color="var(--border-subtle)"
              variant={BackgroundVariant.Dots}
              gap={24}
              size={1}
            />
            <Controls
              showZoom
              showFitView
              showInteractive
              position="bottom-left"
            />
            <MiniMap
              nodeColor={(node) => {
                if (node.type === "note") return "#2a2620";
                const sem = (node.data as Record<string, unknown>)?.semester as number;
                const colors: Record<number, string> = {
                  1: "#4a9eff",
                  2: "#22c55e",
                  3: "#f59e0b",
                  4: "#ef4444",
                  5: "#a855f7",
                  6: "#06b6d4",
                  7: "#ec4899",
                  8: "#84cc16",
                  9: "#f97316",
                  10: "#6366f1",
                };
                return colors[sem] ?? "#3a3a3a";
              }}
              maskColor="rgba(0,0,0,0.7)"
              position="bottom-right"
            />
          </ReactFlow>
        </div>

        {/* Sidebar */}
        <Sidebar
          selectedNode={selectedNode}
          onUpdateNodeData={handleUpdateNodeData}
          onDeleteNode={handleDeleteNode}
        />
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <ReactFlowProvider>
      <EditorCanvas />
    </ReactFlowProvider>
  );
}
