import jsPDF from "jspdf";
import type { Node, Edge } from "@xyflow/react";

interface SubjectData {
  label: string;
  semester?: number;
  type?: "obligatoria" | "electiva" | "optativa";
  notes?: string;
  code?: string;
}

const SEMESTER_COLORS: Record<number, [number, number, number]> = {
  1: [74, 158, 255],
  2: [34, 197, 94],
  3: [245, 158, 11],
  4: [239, 68, 68],
  5: [168, 85, 247],
  6: [6, 182, 212],
  7: [236, 72, 153],
  8: [132, 204, 22],
  9: [249, 115, 22],
  10: [99, 102, 241],
};

const TYPE_LABELS: Record<string, string> = {
  obligatoria: "Obligatoria",
  electiva: "Electiva",
  optativa: "Optativa",
};

export function exportToPDF(nodes: Node[], edges: Edge[]) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let yPos = margin;

  // ---- Header ----
  doc.setFillColor(15, 15, 15);
  doc.rect(0, 0, pageWidth, 45, "F");

  doc.setTextColor(212, 168, 67);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("Organigrama de Materias", margin, 22);

  doc.setTextColor(160, 155, 147);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(
    `Generado el ${new Date().toLocaleDateString("es-AR")} — ${nodes.filter((n) => n.type === "subject").length} materias`,
    margin,
    32
  );

  yPos = 55;

  // ---- Group subjects by semester ----
  const subjects = nodes.filter((n) => n.type === "subject");
  const noteNodes = nodes.filter((n) => n.type === "note");

  const bySemester = new Map<number, Node[]>();
  const unassigned: Node[] = [];

  subjects.forEach((node) => {
    const data = node.data as unknown as SubjectData;
    const sem = data.semester ?? 0;
    if (sem > 0) {
      if (!bySemester.has(sem)) bySemester.set(sem, []);
      bySemester.get(sem)!.push(node);
    } else {
      unassigned.push(node);
    }
  });

  const sortedSemesters = [...bySemester.keys()].sort((a, b) => a - b);

  // Build prerequisite map
  const prereqMap = new Map<string, string[]>();
  edges.forEach((edge) => {
    if (!prereqMap.has(edge.target)) prereqMap.set(edge.target, []);
    prereqMap.get(edge.target)!.push(edge.source);
  });

  const nodeNameMap = new Map<string, string>();
  subjects.forEach((n) => {
    const data = n.data as unknown as SubjectData;
    nodeNameMap.set(n.id, data.label || "Sin nombre");
  });

  // ---- Render function for a subject box ----
  function renderSubjectBox(node: Node, x: number, width: number) {
    const data = node.data as unknown as SubjectData;
    const semColor = SEMESTER_COLORS[data.semester ?? 0] ?? [160, 155, 147];
    const boxHeight = 22 + (data.notes ? 8 : 0);

    // Check page break
    if (yPos + boxHeight + 5 > pageHeight - margin) {
      doc.addPage();
      yPos = margin;
    }

    // Box background
    doc.setFillColor(30, 30, 30);
    doc.roundedRect(x, yPos, width, boxHeight, 2, 2, "F");

    // Left accent bar
    doc.setFillColor(semColor[0], semColor[1], semColor[2]);
    doc.rect(x, yPos, 3, boxHeight, "F");

    // Subject name
    doc.setTextColor(240, 236, 228);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(data.label || "Sin nombre", x + 8, yPos + 7);

    // Type badge
    if (data.type) {
      const typeText = TYPE_LABELS[data.type] || data.type;
      doc.setFontSize(7);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(semColor[0], semColor[1], semColor[2]);
      doc.text(typeText, x + width - 6, yPos + 7, { align: "right" });
    }

    // Code
    if (data.code) {
      doc.setFontSize(7);
      doc.setTextColor(107, 101, 96);
      doc.text(data.code, x + 8, yPos + 13);
    }

    // Prerequisites
    const prereqs = prereqMap.get(node.id);
    if (prereqs && prereqs.length > 0) {
      const names = prereqs
        .map((id) => nodeNameMap.get(id) ?? id)
        .join(", ");
      doc.setFontSize(7);
      doc.setTextColor(107, 101, 96);
      doc.text(`Requiere: ${names}`, x + 8, yPos + (data.code ? 18 : 13), {
        maxWidth: width - 14,
      });
    }

    // Notes
    if (data.notes) {
      doc.setFontSize(7);
      doc.setTextColor(163, 158, 147);
      doc.setFont("helvetica", "italic");
      doc.text(data.notes, x + 8, yPos + boxHeight - 3, {
        maxWidth: width - 14,
      });
      doc.setFont("helvetica", "normal");
    }

    yPos += boxHeight + 4;
  }

  // ---- Render semesters ----
  sortedSemesters.forEach((sem) => {
    const semNodes = bySemester.get(sem)!;
    const semColor = SEMESTER_COLORS[sem] ?? [160, 155, 147];

    // Check page break
    if (yPos + 20 > pageHeight - margin) {
      doc.addPage();
      yPos = margin;
    }

    // Semester header
    doc.setFillColor(semColor[0], semColor[1], semColor[2]);
    doc.roundedRect(margin, yPos, contentWidth, 10, 2, 2, "F");
    doc.setTextColor(15, 15, 15);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text(
      `Cuatrimestre ${sem}  —  ${semNodes.length} materia${semNodes.length > 1 ? "s" : ""}`,
      margin + 6,
      yPos + 7
    );
    yPos += 14;

    semNodes.forEach((node) => renderSubjectBox(node, margin + 4, contentWidth - 8));
    yPos += 4;
  });

  // ---- Unassigned subjects ----
  if (unassigned.length > 0) {
    if (yPos + 20 > pageHeight - margin) {
      doc.addPage();
      yPos = margin;
    }

    doc.setFillColor(107, 101, 96);
    doc.roundedRect(margin, yPos, contentWidth, 10, 2, 2, "F");
    doc.setTextColor(240, 236, 228);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("Sin cuatrimestre asignado", margin + 6, yPos + 7);
    yPos += 14;

    unassigned.forEach((node) => renderSubjectBox(node, margin + 4, contentWidth - 8));
    yPos += 4;
  }

  // ---- Notes section ----
  if (noteNodes.length > 0) {
    if (yPos + 20 > pageHeight - margin) {
      doc.addPage();
      yPos = margin;
    }

    doc.setTextColor(212, 168, 67);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Notas", margin, yPos + 5);
    yPos += 10;

    noteNodes.forEach((node) => {
      const text = (node.data as unknown as { text?: string }).text ?? "";
      if (!text) return;

      if (yPos + 15 > pageHeight - margin) {
        doc.addPage();
        yPos = margin;
      }

      doc.setFillColor(42, 38, 32);
      doc.roundedRect(margin, yPos, contentWidth, 12, 2, 2, "F");
      doc.setTextColor(232, 201, 106);
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.text(`• ${text}`, margin + 6, yPos + 7, {
        maxWidth: contentWidth - 12,
      });
      yPos += 15;
    });
  }

  // ---- Footer on every page ----
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(107, 101, 96);
    doc.text(
      `Materias Organigrama Maker — Página ${i}/${totalPages}`,
      pageWidth / 2,
      pageHeight - 8,
      { align: "center" }
    );
  }

  doc.save("organigrama-materias.pdf");
}
