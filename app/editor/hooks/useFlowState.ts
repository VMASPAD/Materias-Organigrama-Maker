"use client";

import { useState, useCallback, useRef } from "react";
import {
  type Node,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from "@xyflow/react";

const STORAGE_KEY = "materias-organigrama-state";
const MAX_HISTORY = 50;

interface FlowSnapshot {
  nodes: Node[];
  edges: Edge[];
}

function loadFromStorage(): FlowSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as FlowSnapshot;
  } catch {
    return null;
  }
}

function saveToStorage(snapshot: FlowSnapshot) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // quota exceeded — silently fail
  }
}

export function useFlowState(initial?: FlowSnapshot) {
  const saved = useRef(loadFromStorage());
  const defaultState: FlowSnapshot = saved.current ?? initial ?? { nodes: [], edges: [] };

  const [nodes, setNodes] = useState<Node[]>(defaultState.nodes);
  const [edges, setEdges] = useState<Edge[]>(defaultState.edges);

  // Undo/Redo history
  const [history, setHistory] = useState<FlowSnapshot[]>([defaultState]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const isUndoingRef = useRef(false);

  const pushHistory = useCallback(
    (snap: FlowSnapshot) => {
      if (isUndoingRef.current) return;
      setHistory((prev) => {
        const trimmed = prev.slice(0, historyIndex + 1);
        const next = [...trimmed, snap];
        if (next.length > MAX_HISTORY) next.shift();
        return next;
      });
      setHistoryIndex((i) => Math.min(i + 1, MAX_HISTORY - 1));
    },
    [historyIndex]
  );

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => {
      setNodes((nds) => {
        const updated = applyNodeChanges(changes, nds);
        const hasMeaningful = changes.some(
          (c) =>
            c.type === "remove" ||
            (c.type === "position" && !c.dragging)
        );
        if (hasMeaningful) {
          const snap = { nodes: updated, edges };
          pushHistory(snap);
          saveToStorage(snap);
        }
        saveToStorage({ nodes: updated, edges });
        return updated;
      });
    },
    [edges, pushHistory]
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => {
      setEdges((eds) => {
        const updated = applyEdgeChanges(changes, eds);
        const snap = { nodes, edges: updated };
        pushHistory(snap);
        saveToStorage(snap);
        return updated;
      });
    },
    [nodes, pushHistory]
  );

  const onConnect: OnConnect = useCallback(
    (connection) => {
      setEdges((eds) => {
        const updated = addEdge(
          { ...connection, type: "smoothstep", animated: true },
          eds
        );
        const snap = { nodes, edges: updated };
        pushHistory(snap);
        saveToStorage(snap);
        return updated;
      });
    },
    [nodes, pushHistory]
  );

  const undo = useCallback(() => {
    if (historyIndex <= 0) return;
    isUndoingRef.current = true;
    const idx = historyIndex - 1;
    const snap = history[idx];
    setNodes(snap.nodes);
    setEdges(snap.edges);
    setHistoryIndex(idx);
    saveToStorage(snap);
    requestAnimationFrame(() => {
      isUndoingRef.current = false;
    });
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex >= history.length - 1) return;
    isUndoingRef.current = true;
    const idx = historyIndex + 1;
    const snap = history[idx];
    setNodes(snap.nodes);
    setEdges(snap.edges);
    setHistoryIndex(idx);
    saveToStorage(snap);
    requestAnimationFrame(() => {
      isUndoingRef.current = false;
    });
  }, [history, historyIndex]);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  // Import/Export
  const exportJSON = useCallback(() => {
    const data = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "organigrama.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [nodes, edges]);

  const importJSON = useCallback(
    (json: string) => {
      try {
        const data = JSON.parse(json) as FlowSnapshot;
        if (!Array.isArray(data.nodes) || !Array.isArray(data.edges)) {
          throw new Error("Invalid format");
        }
        setNodes(data.nodes);
        setEdges(data.edges);
        const snap = { nodes: data.nodes, edges: data.edges };
        pushHistory(snap);
        saveToStorage(snap);
      } catch (err) {
        alert("Error al importar: el archivo JSON no tiene el formato correcto.");
        console.error(err);
      }
    },
    [pushHistory]
  );

  const clearAll = useCallback(() => {
    const snap = { nodes: [], edges: [] };
    setNodes([]);
    setEdges([]);
    pushHistory(snap);
    saveToStorage(snap);
  }, [pushHistory]);

  return {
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
  };
}
