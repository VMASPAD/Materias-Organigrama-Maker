"use client";

import { memo, useCallback } from "react";
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";

export type NoteNodeData = {
  text: string;
};

export type NoteNodeType = Node<NoteNodeData, "note">;

function NoteNode({ data, id }: NodeProps<NoteNodeType>) {
  const handleTextChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const event = new CustomEvent("node-data-update", {
        detail: { id, field: "text", value: e.target.value },
        bubbles: true,
      });
      e.target.dispatchEvent(event);
    },
    [id]
  );

  return (
    <>
      <Handle type="target" position={Position.Top} />
      <div className="note-node">
        <div className="note-node-label">📝 Nota</div>
        <textarea
          className="nodrag"
          value={data.text ?? ""}
          onChange={handleTextChange}
          placeholder="Escribí una nota..."
          rows={3}
        />
      </div>
      <Handle type="source" position={Position.Bottom} />
    </>
  );
}

export default memo(NoteNode);
