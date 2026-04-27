"use client";

import { useState } from "react";
import { createBrowserSupabaseClient } from "../lib/supabaseClient";

export default function EvidenceUploader({ taskId, studentId, parentId }) {
  const supabase = createBrowserSupabaseClient();
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");

  async function uploadEvidence(e) {
    e.preventDefault();
    if (!file) return setStatus("Selecciona una foto, PDF o documento.");

    setStatus("Subiendo evidencia...");
    const path = `submissions/${studentId || parentId}/${Date.now()}-${file.name}`;
    const { error: uploadError } = await supabase.storage.from("idea-files").upload(path, file, { upsert: false });
    if (uploadError) return setStatus(uploadError.message);

    const { data: publicUrlData } = supabase.storage.from("idea-files").getPublicUrl(path);
    const { error: dbError } = await supabase.from("submissions").insert({
      task_id: taskId,
      student_id: studentId || null,
      parent_id: parentId || null,
      file_url: publicUrlData.publicUrl,
      notes,
      status: "submitted"
    });

    if (dbError) return setStatus(dbError.message);
    setStatus("✅ Evidencia enviada correctamente.");
    setFile(null);
    setNotes("");
  }

  return (
    <form onSubmit={uploadEvidence} style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 16, padding: 16, marginTop: 12 }}>
      <strong>📸 Subir evidencia de tarea/proyecto</strong>
      <p style={{ color: "#64748B", fontSize: 13 }}>Puedes subir foto de actividad manipulativa, ficha completada, PDF o documento.</p>
      <input type="file" accept="image/*,.pdf,.doc,.docx" onChange={(e) => setFile(e.target.files?.[0])} style={{ display: "block", margin: "12px 0" }} />
      <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Comentario para el maestro o terapeuta..." style={{ width: "100%", minHeight: 80, borderRadius: 12, border: "1px solid #E2E8F0", padding: 12 }} />
      <button type="submit" style={{ marginTop: 10, background: "#2563EB", color: "white", border: 0, borderRadius: 12, padding: "10px 16px", fontWeight: 800 }}>Enviar evidencia</button>
      {status && <p style={{ fontWeight: 700 }}>{status}</p>}
    </form>
  );
}
