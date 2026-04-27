"use client";

import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const COLORS = {
  primary: "#2563EB",
  primaryLight: "#EFF6FF",
  primaryDark: "#1D4ED8",
  teal: "#0D9488",
  tealLight: "#F0FDFA",
  coral: "#F97316",
  coralLight: "#FFF7ED",
  violet: "#7C3AED",
  violetLight: "#F5F3FF",
  amber: "#F59E0B",
  amberLight: "#FFFBEB",
  green: "#16A34A",
  greenLight: "#F0FDF4",
  rose: "#E11D48",
  roseLight: "#FFF1F2",
  bg: "#F8FAFC",
  card: "#FFFFFF",
  border: "#E2E8F0",
  text: "#0F172A",
  textMuted: "#64748B",
  textLight: "#94A3B8",
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const MOCK_USERS = {
  admin: { id: 1, name: "Dra. Carmen López", role: "admin", avatar: "CL", email: "carmen@ideaacademy.mx" },
  teacher: { id: 2, name: "Mtra. Ana García", role: "teacher", avatar: "AG", email: "ana@ideaacademy.mx" },
  therapist: { id: 3, name: "Lic. Pedro Martínez", role: "therapist", avatar: "PM", email: "pedro@ideaacademy.mx" },
  parent: { id: 4, name: "Familia Hernández", role: "parent", avatar: "FH", email: "familia@email.com" },
  student: { id: 5, name: "Sofía Hernández", role: "student", avatar: "SH", email: "sofia@email.com", age: 9 },
};

const MOCK_COURSES = [
  { id: 1, title: "Matemáticas con Base 10", subject: "Matemáticas", level: "3er Grado", color: COLORS.primary, icon: "🔢", students: 12, progress: 68, lessons: 8, teacher: "Mtra. Ana García", active: true },
  { id: 2, title: "Lectura y Escritura Creativa", subject: "Español", level: "3er Grado", color: COLORS.teal, icon: "📖", students: 12, progress: 45, lessons: 10, teacher: "Mtra. Ana García", active: true },
  { id: 3, title: "Exploración del Mundo Natural", subject: "Ciencias", level: "3er Grado", color: COLORS.violet, icon: "🌱", students: 10, progress: 30, lessons: 6, teacher: "Mtro. Luis Torres", active: true },
  { id: 4, title: "Atención y Concentración", subject: "Terapia Ocupacional", level: "Todos", color: COLORS.coral, icon: "🧠", students: 8, progress: 55, lessons: 5, teacher: "Lic. Pedro Martínez", active: true },
];

const MOCK_LESSONS = [
  { id: 1, courseId: 1, title: "¿Qué son las unidades, decenas y centenas?", objective: "Identificar el valor posicional en números hasta 999", status: "completed", duration: "45 min", hasVideo: true, hasActivity: true, hasGame: true },
  { id: 2, courseId: 1, title: "Construyendo números con bloques Base 10", objective: "Representar cantidades con material concreto", status: "in_progress", duration: "50 min", hasVideo: true, hasActivity: true, hasGame: false },
  { id: 3, courseId: 1, title: "Comparar y ordenar números", objective: "Usar >, < y = con números de hasta 3 cifras", status: "locked", duration: "40 min", hasVideo: true, hasActivity: false, hasGame: true },
  { id: 4, courseId: 1, title: "Suma con reagrupación", objective: "Aplicar el algoritmo de suma con llevadas", status: "locked", duration: "55 min", hasVideo: true, hasActivity: true, hasGame: true },
];

const MOCK_TASKS = [
  { id: 1, title: "Ficha: Valor posicional", course: "Matemáticas", dueDate: "2024-04-28", status: "pending", type: "worksheet", points: 10 },
  { id: 2, title: "Construir número con bloques y foto", course: "Matemáticas", dueDate: "2024-04-30", status: "submitted", type: "evidence", points: 15 },
  { id: 3, title: "Lectura: El jardín secreto", course: "Español", dueDate: "2024-05-02", status: "graded", grade: 9, type: "reading", points: 10 },
  { id: 4, title: "Quiz: Comparación de números", course: "Matemáticas", dueDate: "2024-05-05", status: "pending", type: "quiz", points: 20 },
];

const MOCK_STUDENTS = [
  { id: 1, name: "Sofía Hernández", age: 9, grade: "3ro", progress: 72, avatar: "SH", badges: 5, needs: ["Dislexia leve"], therapist: "Lic. Pedro" },
  { id: 2, name: "Mateo Torres", age: 10, grade: "3ro", progress: 58, avatar: "MT", badges: 3, needs: ["TDAH"], therapist: "Lic. Pedro" },
  { id: 3, name: "Valentina Ruiz", age: 9, grade: "3ro", progress: 85, avatar: "VR", badges: 7, needs: [], therapist: null },
  { id: 4, name: "Diego Morales", age: 11, grade: "4to", progress: 43, avatar: "DM", badges: 2, needs: ["TEA leve"], therapist: "Lic. Pedro" },
  { id: 5, name: "Isabella Castro", age: 9, grade: "3ro", progress: 91, avatar: "IC", badges: 9, needs: [], therapist: null },
];

const MOCK_BADGES = [
  { id: 1, name: "Primera Lección", icon: "⭐", earned: true },
  { id: 2, name: "Matemático Jr.", icon: "🔢", earned: true },
  { id: 3, name: "Lector Estrella", icon: "📚", earned: true },
  { id: 4, name: "Constancia", icon: "🏆", earned: false },
  { id: 5, name: "Científico", icon: "🔬", earned: false },
  { id: 6, name: "Creativo", icon: "🎨", earned: false },
];

const MOCK_THERAPY_REPORTS = [
  { id: 1, student: "Sofía Hernández", date: "2024-04-22", area: "Psicopedagogía", objective: "Reforzar conciencia fonológica", status: "En progreso", notes: "Sofía muestra avances significativos en la segmentación silábica." },
  { id: 2, student: "Mateo Torres", date: "2024-04-20", area: "Atención y Conducta", objective: "Estrategias de autorregulación", status: "En progreso", notes: "Se trabaja con temporizador visual. Responde bien a las pausas activas." },
  { id: 3, student: "Diego Morales", date: "2024-04-18", area: "Terapia Ocupacional", objective: "Integración sensorial", status: "Iniciando", notes: "Evaluación inicial completada. Plan de intervención diseñado." },
];

const MOCK_AGENDA = [
  { id: 1, title: "Clase: Matemáticas - 3ro", time: "09:00", date: "Hoy", color: COLORS.primary, type: "class" },
  { id: 2, title: "Sesión terapéutica - Sofía H.", time: "11:00", date: "Hoy", color: COLORS.teal, type: "therapy" },
  { id: 3, title: "Clase: Lectura Creativa", time: "13:00", date: "Hoy", color: COLORS.violet, type: "class" },
  { id: 4, title: "Reunión con familia Hernández", time: "15:30", date: "Mañana", color: COLORS.coral, type: "meeting" },
  { id: 5, title: "Sesión terapéutica - Mateo T.", time: "10:00", date: "Mañana", color: COLORS.teal, type: "therapy" },
];

const MOCK_NOTIFICATIONS = [
  { id: 1, text: "Sofía entregó su tarea de matemáticas", time: "Hace 10 min", read: false, icon: "📝" },
  { id: 2, text: "Nuevo reporte terapéutico de Lic. Pedro", time: "Hace 1 hora", read: false, icon: "🧠" },
  { id: 3, text: "Familia Hernández envió un mensaje", time: "Hace 2 horas", read: true, icon: "💬" },
  { id: 4, text: "Recordatorio: Clase de Ciencias mañana 9am", time: "Hace 3 horas", read: true, icon: "📅" },
];

// ─── UTILITY COMPONENTS ──────────────────────────────────────────────────────

const Avatar = ({ initials, size = 36, color = COLORS.primary, img }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%",
    background: img ? "transparent" : `linear-gradient(135deg, ${color}CC, ${color})`,
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontWeight: 700, fontSize: size * 0.35,
    flexShrink: 0, fontFamily: "'Nunito', sans-serif",
    boxShadow: `0 2px 8px ${color}40`,
  }}>
    {initials}
  </div>
);

const Badge = ({ children, color = COLORS.primary, size = "sm" }) => (
  <span style={{
    background: color + "15", color: color,
    borderRadius: 20, padding: size === "sm" ? "2px 10px" : "4px 14px",
    fontSize: size === "sm" ? 11 : 13, fontWeight: 700,
    fontFamily: "'Nunito', sans-serif", letterSpacing: 0.3,
  }}>{children}</span>
);

const ProgressBar = ({ value, color = COLORS.primary, height = 8, animated = false }) => (
  <div style={{ background: color + "20", borderRadius: 99, height, overflow: "hidden" }}>
    <div style={{
      width: `${value}%`, height: "100%", borderRadius: 99,
      background: `linear-gradient(90deg, ${color}, ${color}CC)`,
      transition: "width 1s cubic-bezier(0.4,0,0.2,1)",
    }} />
  </div>
);

const Card = ({ children, style, onClick, hover = true }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: COLORS.card, borderRadius: 16, border: `1px solid ${COLORS.border}`,
        padding: 20, transition: "all 0.2s",
        boxShadow: hovered ? "0 8px 32px rgba(0,0,0,0.10)" : "0 1px 4px rgba(0,0,0,0.05)",
        transform: hovered && onClick ? "translateY(-2px)" : "none",
        cursor: onClick ? "pointer" : "default", ...style
      }}
    >{children}</div>
  );
};

const Btn = ({ children, variant = "primary", size = "md", onClick, icon, fullWidth, disabled }) => {
  const [hov, setHov] = useState(false);
  const variants = {
    primary: { bg: COLORS.primary, color: "#fff", border: "none" },
    secondary: { bg: COLORS.primaryLight, color: COLORS.primary, border: "none" },
    teal: { bg: COLORS.teal, color: "#fff", border: "none" },
    ghost: { bg: hov ? COLORS.border + "80" : "transparent", color: COLORS.text, border: `1px solid ${COLORS.border}` },
    danger: { bg: COLORS.rose, color: "#fff", border: "none" },
    coral: { bg: COLORS.coral, color: "#fff", border: "none" },
    violet: { bg: COLORS.violet, color: "#fff", border: "none" },
  };
  const s = variants[variant] || variants.primary;
  const pad = size === "sm" ? "6px 14px" : size === "lg" ? "14px 28px" : "10px 20px";
  const fs = size === "sm" ? 12 : size === "lg" ? 16 : 14;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: s.bg, color: s.color, border: s.border,
        padding: pad, borderRadius: 10, fontSize: fs, fontWeight: 700,
        cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
        display: "flex", alignItems: "center", gap: 6,
        width: fullWidth ? "100%" : "auto",
        transition: "all 0.15s", fontFamily: "'Nunito', sans-serif",
        boxShadow: variant === "primary" || variant === "teal" || variant === "violet" || variant === "coral"
          ? hov ? "0 4px 16px rgba(0,0,0,0.18)" : "0 2px 8px rgba(0,0,0,0.10)"
          : "none",
        transform: hov && !disabled ? "translateY(-1px)" : "none",
      }}
    >
      {icon && <span>{icon}</span>}{children}
    </button>
  );
};

const StatCard = ({ label, value, icon, color = COLORS.primary, trend }) => (
  <Card style={{ padding: "20px 24px" }}>
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 13, color: COLORS.textMuted, fontWeight: 600, marginBottom: 6 }}>{label}</div>
        <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.text, lineHeight: 1 }}>{value}</div>
        {trend && <div style={{ fontSize: 12, color: COLORS.green, fontWeight: 700, marginTop: 6 }}>↑ {trend}</div>}
      </div>
      <div style={{ fontSize: 32, background: color + "15", borderRadius: 12, padding: 10, lineHeight: 1 }}>{icon}</div>
    </div>
  </Card>
);

// ─── AI ASSISTANT MODAL ───────────────────────────────────────────────────────
const AIAssistant = ({ onClose, role }) => {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "¡Hola! Soy el Asistente IDEA 🌟 ¿En qué puedo ayudarte hoy?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const suggestions = {
    admin: ["Crear estructura curricular de 3er grado", "Generar reporte institucional", "Sugerir plan semestral"],
    teacher: ["Crear plan de clase: valor posicional", "Hacer ficha de actividad manipulativa", "Generar quiz de matemáticas", "Adaptar tarea para TDAH"],
    therapist: ["Redactar reporte de intervención", "Sugerir actividades para dislexia", "Crear plan de objetivos terapéuticos"],
    parent: ["¿Cómo puedo ayudar a mi hijo con la tarea?", "Actividades para practicar en casa", "¿Qué materiales necesito?"],
    student: ["No entiendo las decenas", "¿Cómo hago este ejercicio?", "¡Quiero aprender más sobre números!"],
  };

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = text.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);

    const systemPrompts = {
      admin: "Eres el Asistente IDEA para directivos de IDEA Academy. Ayudas con planificación institucional, estructura curricular y análisis académico. Eres profesional y estratégico.",
      teacher: "Eres el Asistente IDEA para maestros. Ayudas a crear planes de clase, fichas didácticas, quizzes, adaptaciones curriculares y actividades manipulativas. Eres creativo y pedagógico. Sigues el modelo 'No solo veo, hago': video + manipulativo + juego + trabajo independiente + evidencia.",
      therapist: "Eres el Asistente IDEA para terapeutas. Ayudas a redactar reportes de intervención, crear planes terapéuticos, sugerir actividades para necesidades específicas (TDAH, TEA, dislexia, etc.). Eres empático y especializado.",
      parent: "Eres el Asistente IDEA para familias. Respondes preguntas sobre las actividades y tareas de sus hijos, das orientación general sobre apoyo en casa. Eres cálido, claro y comprensible para cualquier nivel digital.",
      student: "Eres el Asistente IDEA para estudiantes. Explicas conceptos de forma muy sencilla y motivadora, usando ejemplos divertidos. NO das las respuestas directamente, sino que guías paso a paso. Usas emojis amigables y eres muy alentador.",
    };

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompts[role] || systemPrompts.teacher,
          messages: [
            ...messages.filter(m => m.role === "user" || m.role === "assistant").map(m => ({
              role: m.role, content: m.text
            })),
            { role: "user", content: userMsg }
          ]
        })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Lo siento, ocurrió un error. Intenta de nuevo.";
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "Hubo un error de conexión. Por favor intenta de nuevo." }]);
    }
    setLoading(false);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000,
      display: "flex", alignItems: "flex-end", justifyContent: "flex-end",
      padding: "20px", backdropFilter: "blur(4px)"
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", borderRadius: 20, width: 420, maxWidth: "calc(100vw - 40px)",
        height: 580, display: "flex", flexDirection: "column",
        boxShadow: "0 20px 60px rgba(0,0,0,0.25)", overflow: "hidden"
      }}>
        {/* Header */}
        <div style={{
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.violet})`,
          padding: "16px 20px", display: "flex", alignItems: "center", gap: 12
        }}>
          <div style={{ fontSize: 28 }}>🤖</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>Asistente IDEA</div>
            <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>Powered by Claude AI • Siempre disponible</div>
          </div>
          <button onClick={onClose} style={{ marginLeft: "auto", background: "rgba(255,255,255,0.2)", border: "none", color: "#fff", borderRadius: 8, padding: "4px 10px", cursor: "pointer", fontSize: 16 }}>✕</button>
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div style={{ padding: "12px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8, fontWeight: 600 }}>Sugerencias rápidas:</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {(suggestions[role] || suggestions.teacher).map((s, i) => (
                <button key={i} onClick={() => sendMessage(s)} style={{
                  background: COLORS.primaryLight, color: COLORS.primary, border: "none",
                  borderRadius: 20, padding: "5px 12px", fontSize: 11, cursor: "pointer", fontWeight: 600
                }}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <div style={{ flex: 1, overflow: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "80%", padding: "10px 14px", borderRadius: m.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                background: m.role === "user" ? COLORS.primary : COLORS.bg,
                color: m.role === "user" ? "#fff" : COLORS.text,
                fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap",
                border: m.role !== "user" ? `1px solid ${COLORS.border}` : "none",
              }}>{m.text}</div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", gap: 6, padding: "10px 14px", background: COLORS.bg, borderRadius: "4px 16px 16px 16px", width: 60, border: `1px solid ${COLORS.border}` }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.primary, animation: `bounce 1.2s ${i * 0.2}s infinite` }} />
              ))}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ padding: 12, borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 8 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
            placeholder="Escribe tu mensaje..."
            style={{
              flex: 1, padding: "10px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`,
              fontSize: 14, outline: "none", fontFamily: "'Nunito', sans-serif"
            }}
          />
          <button onClick={() => sendMessage(input)} disabled={!input.trim() || loading} style={{
            background: COLORS.primary, color: "#fff", border: "none",
            borderRadius: 10, padding: "10px 16px", cursor: "pointer", fontSize: 18
          }}>➤</button>
        </div>
      </div>
    </div>
  );
};

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const Sidebar = ({ role, activeSection, setActiveSection, collapsed, user, onLogout }) => {
  const navItems = {
    admin: [
      { id: "dashboard", icon: "🏠", label: "Dashboard" },
      { id: "courses", icon: "📚", label: "Cursos" },
      { id: "students", icon: "👥", label: "Alumnos" },
      { id: "teachers", icon: "👩‍🏫", label: "Maestros" },
      { id: "therapists", icon: "🧠", label: "Terapeutas" },
      { id: "reports", icon: "📊", label: "Reportes" },
      { id: "agenda", icon: "📅", label: "Agenda" },
      { id: "messages", icon: "💬", label: "Mensajes" },
      { id: "settings", icon: "⚙️", label: "Configuración" },
    ],
    teacher: [
      { id: "dashboard", icon: "🏠", label: "Inicio" },
      { id: "courses", icon: "📚", label: "Mis Cursos" },
      { id: "students", icon: "👥", label: "Mis Alumnos" },
      { id: "tasks", icon: "📝", label: "Tareas" },
      { id: "agenda", icon: "📅", label: "Agenda" },
      { id: "messages", icon: "💬", label: "Mensajes" },
      { id: "resources", icon: "🗂️", label: "Recursos" },
    ],
    therapist: [
      { id: "dashboard", icon: "🏠", label: "Inicio" },
      { id: "students", icon: "👥", label: "Mis Alumnos" },
      { id: "reports", icon: "📋", label: "Reportes" },
      { id: "sessions", icon: "🧠", label: "Sesiones" },
      { id: "agenda", icon: "📅", label: "Agenda" },
      { id: "messages", icon: "💬", label: "Mensajes" },
    ],
    parent: [
      { id: "dashboard", icon: "🏠", label: "Inicio" },
      { id: "courses", icon: "📚", label: "Cursos" },
      { id: "tasks", icon: "📝", label: "Tareas" },
      { id: "progress", icon: "📈", label: "Progreso" },
      { id: "portfolio", icon: "🗂️", label: "Portafolio" },
      { id: "reports", icon: "📋", label: "Reportes" },
      { id: "agenda", icon: "📅", label: "Agenda" },
      { id: "messages", icon: "💬", label: "Mensajes" },
    ],
    student: [
      { id: "dashboard", icon: "🏠", label: "Mi Espacio" },
      { id: "courses", icon: "📚", label: "Mis Clases" },
      { id: "tasks", icon: "📝", label: "Tareas" },
      { id: "badges", icon: "🏆", label: "Logros" },
      { id: "agenda", icon: "📅", label: "Mi Agenda" },
      { id: "messages", icon: "💬", label: "Mensajes" },
    ],
  };

  const roleColors = { admin: COLORS.primary, teacher: COLORS.teal, therapist: COLORS.violet, parent: COLORS.coral, student: COLORS.amber };
  const color = roleColors[role] || COLORS.primary;

  return (
    <div style={{
      width: collapsed ? 68 : 240, background: "#0F172A",
      height: "100vh", display: "flex", flexDirection: "column",
      transition: "width 0.3s", flexShrink: 0, position: "sticky", top: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: collapsed ? "20px 16px" : "20px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontSize: 28, flexShrink: 0 }}>🌟</div>
          {!collapsed && <div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 18, lineHeight: 1 }}>IDEA</div>
            <div style={{ color: color, fontWeight: 700, fontSize: 12 }}>Academy</div>
          </div>}
        </div>
      </div>

      {/* Role badge */}
      {!collapsed && (
        <div style={{ padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar initials={user.avatar} size={36} color={color} />
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, lineHeight: 1.2 }}>{user.name}</div>
              <Badge color={color} size="sm">{user.role === "admin" ? "Administrador" : user.role === "teacher" ? "Maestro/a" : user.role === "therapist" ? "Terapeuta" : user.role === "parent" ? "Familia" : "Estudiante"}</Badge>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px", overflow: "auto" }}>
        {(navItems[role] || navItems.admin).map(item => (
          <button key={item.id} onClick={() => setActiveSection(item.id)} style={{
            width: "100%", background: activeSection === item.id ? color + "25" : "transparent",
            border: activeSection === item.id ? `1px solid ${color}40` : "1px solid transparent",
            borderRadius: 10, padding: collapsed ? "12px" : "10px 14px",
            display: "flex", alignItems: "center", gap: 10,
            color: activeSection === item.id ? color : "rgba(255,255,255,0.6)",
            fontSize: 14, fontWeight: activeSection === item.id ? 700 : 500,
            cursor: "pointer", transition: "all 0.15s", textAlign: "left", marginBottom: 2,
            justifyContent: collapsed ? "center" : "flex-start"
          }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
            {!collapsed && item.label}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <button onClick={onLogout} style={{
          width: "100%", background: "transparent", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 10, padding: collapsed ? "12px" : "10px 14px",
          display: "flex", alignItems: "center", gap: 10, justifyContent: collapsed ? "center" : "flex-start",
          color: "rgba(255,255,255,0.5)", fontSize: 13, cursor: "pointer", transition: "all 0.15s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.15)"; e.currentTarget.style.color = "#FCA5A5"; e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
        >
          <span style={{ fontSize: 18 }}>🚪</span>
          {!collapsed && "Cerrar sesión"}
        </button>
      </div>
    </div>
  );
};

// ─── TOPBAR ───────────────────────────────────────────────────────────────────
const TopBar = ({ title, user, onAIClick, onNotifClick, notifCount, onCollapseToggle }) => (
  <div style={{
    background: "#fff", borderBottom: `1px solid ${COLORS.border}`,
    padding: "12px 24px", display: "flex", alignItems: "center", gap: 16,
    position: "sticky", top: 0, zIndex: 100,
  }}>
    <button onClick={onCollapseToggle} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", padding: 4, borderRadius: 8, color: COLORS.textMuted }}>☰</button>
    <div>
      <div style={{ fontWeight: 800, fontSize: 18, color: COLORS.text }}>{title}</div>
      <div style={{ fontSize: 12, color: COLORS.textMuted }}>IDEA Academy • Espacio y Psicopedagogía</div>
    </div>
    <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
      {/* AI Button */}
      <button onClick={onAIClick} style={{
        background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.violet})`,
        color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px",
        fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
        boxShadow: "0 2px 8px rgba(124,58,237,0.3)"
      }}>🤖 Asistente IDEA</button>

      {/* Notifs */}
      <button onClick={onNotifClick} style={{ position: "relative", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "8px 12px", cursor: "pointer", fontSize: 18 }}>
        🔔
        {notifCount > 0 && <span style={{ position: "absolute", top: -4, right: -4, background: COLORS.rose, color: "#fff", borderRadius: "50%", width: 18, height: 18, fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{notifCount}</span>}
      </button>

      <Avatar initials={user.avatar} size={36} />
    </div>
  </div>
);

// ─── DASHBOARD CONTENT SECTIONS ──────────────────────────────────────────────

const AdminDashboard = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
      <StatCard label="Alumnos Activos" value="47" icon="👥" color={COLORS.primary} trend="3 este mes" />
      <StatCard label="Cursos Activos" value="12" icon="📚" color={COLORS.teal} />
      <StatCard label="Maestros" value="8" icon="👩‍🏫" color={COLORS.violet} />
      <StatCard label="Terapeutas" value="3" icon="🧠" color={COLORS.coral} />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
      <Card>
        <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 16, color: COLORS.text }}>📊 Progreso por Curso</div>
        {MOCK_COURSES.map(c => (
          <div key={c.id} style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{c.icon} {c.title}</div>
              <div style={{ fontWeight: 700, color: c.color }}>{c.progress}%</div>
            </div>
            <ProgressBar value={c.progress} color={c.color} />
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>{c.students} alumnos • {c.teacher}</div>
          </div>
        ))}
      </Card>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Card style={{ padding: 20 }}>
          <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 14, color: COLORS.text }}>📅 Agenda Hoy</div>
          {MOCK_AGENDA.filter(a => a.date === "Hoy").map(a => (
            <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, padding: "8px 12px", background: a.color + "10", borderRadius: 10, borderLeft: `3px solid ${a.color}` }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: a.color }}>{a.time}</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{a.title}</div>
            </div>
          ))}
        </Card>
        <Card style={{ padding: 20 }}>
          <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 14, color: COLORS.text }}>🚀 Acciones Rápidas</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Btn variant="primary" fullWidth icon="➕">Nuevo Alumno</Btn>
            <Btn variant="teal" fullWidth icon="📚">Nuevo Curso</Btn>
            <Btn variant="ghost" fullWidth icon="📊">Ver Reportes</Btn>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

const TeacherDashboard = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
      <StatCard label="Mis Alumnos" value="24" icon="👥" color={COLORS.teal} />
      <StatCard label="Tareas Pendientes de Revisar" value="8" icon="📝" color={COLORS.coral} />
      <StatCard label="Cursos Activos" value="4" icon="📚" color={COLORS.primary} />
      <StatCard label="Lecciones Esta Semana" value="12" icon="✏️" color={COLORS.violet} />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20 }}>
      <div>
        <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 16, color: COLORS.text }}>Mis Cursos</div>
        <div style={{ display: "grid", gap: 14 }}>
          {MOCK_COURSES.slice(0, 3).map(c => (
            <Card key={c.id} hover onClick={() => {}} style={{ padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ fontSize: 36, background: c.color + "15", borderRadius: 12, padding: 10 }}>{c.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{c.title}</div>
                  <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 8 }}>{c.students} alumnos • {c.lessons} lecciones</div>
                  <ProgressBar value={c.progress} color={c.color} height={6} />
                </div>
                <Btn variant="secondary" size="sm">Abrir</Btn>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 16, color: COLORS.text }}>Entregas Recientes</div>
        {MOCK_STUDENTS.slice(0, 4).map(s => (
          <Card key={s.id} style={{ marginBottom: 10, padding: "12px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar initials={s.avatar} size={32} color={COLORS.teal} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{s.name}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>Entregó: Ficha valor posicional</div>
              </div>
              <Btn variant="secondary" size="sm">Revisar</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

const TherapistDashboard = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
      <StatCard label="Alumnos Asignados" value="8" icon="👥" color={COLORS.violet} />
      <StatCard label="Sesiones Esta Semana" value="12" icon="🧠" color={COLORS.teal} />
      <StatCard label="Reportes Pendientes" value="3" icon="📋" color={COLORS.coral} />
      <StatCard label="Objetivos Activos" value="24" icon="🎯" color={COLORS.primary} />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20 }}>
      <div>
        <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 16 }}>Reportes Recientes</div>
        {MOCK_THERAPY_REPORTS.map(r => (
          <Card key={r.id} style={{ marginBottom: 14, padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{r.student}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{r.area} • {r.date}</div>
              </div>
              <Badge color={COLORS.teal}>{r.status}</Badge>
            </div>
            <div style={{ fontWeight: 700, fontSize: 13, color: COLORS.violet, marginBottom: 4 }}>Objetivo: {r.objective}</div>
            <div style={{ fontSize: 13, color: COLORS.textMuted }}>{r.notes}</div>
            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
              <Btn variant="ghost" size="sm" icon="✏️">Editar</Btn>
              <Btn variant="secondary" size="sm" icon="📤">Enviar a Familia</Btn>
            </div>
          </Card>
        ))}
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 16 }}>Mis Alumnos</div>
        {MOCK_STUDENTS.filter(s => s.therapist).map(s => (
          <Card key={s.id} style={{ marginBottom: 10, padding: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar initials={s.avatar} size={36} color={COLORS.violet} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{s.name}</div>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
                  {s.needs.map(n => <Badge key={n} color={COLORS.coral} size="sm">{n}</Badge>)}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

const ParentDashboard = ({ studentName = "Sofía" }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <Card style={{ background: `linear-gradient(135deg, ${COLORS.coral}, ${COLORS.amber})`, border: "none", padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ fontSize: 50 }}>👧</div>
        <div>
          <div style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>¡Hola, Familia Hernández!</div>
          <div style={{ color: "rgba(255,255,255,0.9)", fontSize: 15 }}>Sofía tiene 2 tareas pendientes esta semana 📝</div>
        </div>
      </div>
    </Card>

    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
      <div>
        <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 16 }}>Cursos de Sofía</div>
        {MOCK_COURSES.slice(0, 3).map(c => (
          <Card key={c.id} style={{ marginBottom: 12, padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 30 }}>{c.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{c.title}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 6 }}>{c.teacher}</div>
                <ProgressBar value={c.progress} color={c.color} />
                <div style={{ fontSize: 12, color: c.color, fontWeight: 700, marginTop: 4 }}>{c.progress}% completado</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 16 }}>Tareas Pendientes</div>
        {MOCK_TASKS.filter(t => t.status === "pending").map(t => (
          <Card key={t.id} style={{ marginBottom: 10, padding: 14, borderLeft: `3px solid ${COLORS.coral}` }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{t.title}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted }}>{t.course}</div>
            <div style={{ fontSize: 11, color: COLORS.rose, fontWeight: 700, marginTop: 4 }}>📅 Entrega: {t.dueDate}</div>
          </Card>
        ))}
        <Card style={{ padding: 14, background: COLORS.greenLight, border: `1px solid ${COLORS.green}30` }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.green }}>✅ Tarea Entregada</div>
          <div style={{ fontSize: 13 }}>Construir número con bloques</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted }}>Esperando revisión del maestro</div>
        </Card>
      </div>
    </div>
  </div>
);

const StudentDashboard = ({ user }) => {
  const [points] = useState(340);
  const level = Math.floor(points / 100) + 1;
  const nextLevel = level * 100;
  const progress = (points % 100);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Hero card */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.violet})`,
        borderRadius: 20, padding: 28, display: "flex", alignItems: "center", gap: 20,
        color: "#fff", position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", right: -20, top: -20, fontSize: 120, opacity: 0.1 }}>⭐</div>
        <div style={{ fontSize: 64 }}>🦸</div>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>¡Hola, {user.name.split(" ")[0]}! 👋</div>
          <div style={{ fontSize: 15, opacity: 0.9, marginBottom: 10 }}>Nivel {level} • {points} puntos ⭐</div>
          <ProgressBar value={progress} color="rgba(255,255,255,0.8)" height={10} />
          <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>{progress}/100 puntos para el siguiente nivel 🚀</div>
        </div>
      </div>

      {/* Badges */}
      <Card>
        <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 14 }}>🏆 Mis Logros</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {MOCK_BADGES.map(b => (
            <div key={b.id} style={{
              textAlign: "center", opacity: b.earned ? 1 : 0.35,
              background: b.earned ? COLORS.amberLight : COLORS.bg,
              border: `2px solid ${b.earned ? COLORS.amber : COLORS.border}`,
              borderRadius: 12, padding: "12px 16px", minWidth: 80,
            }}>
              <div style={{ fontSize: 28 }}>{b.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 700, marginTop: 4, color: b.earned ? COLORS.amber : COLORS.textMuted }}>{b.name}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* My courses */}
      <div>
        <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 16 }}>📚 Mis Clases</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {MOCK_COURSES.map(c => (
            <Card key={c.id} hover onClick={() => {}} style={{ padding: 20 }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>{c.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{c.title}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 12 }}>{c.lessons} lecciones</div>
              <ProgressBar value={c.progress} color={c.color} />
              <div style={{ fontSize: 12, color: c.color, fontWeight: 700, marginTop: 6 }}>{c.progress}% ¡Sigue así! 🎯</div>
              <div style={{ marginTop: 12 }}>
                <Btn variant="primary" size="sm" fullWidth>Continuar →</Btn>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Tasks */}
      <Card>
        <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 14 }}>📝 Mis Tareas</div>
        {MOCK_TASKS.map(t => (
          <div key={t.id} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
            background: t.status === "graded" ? COLORS.greenLight : t.status === "submitted" ? COLORS.amberLight : COLORS.bg,
            borderRadius: 12, marginBottom: 8, border: `1px solid ${t.status === "graded" ? COLORS.green + "30" : COLORS.border}`
          }}>
            <div style={{ fontSize: 20 }}>
              {t.status === "graded" ? "✅" : t.status === "submitted" ? "⏳" : "📌"}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{t.title}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>{t.course} • {t.points} pts</div>
            </div>
            {t.status === "graded" && <Badge color={COLORS.green}>{t.grade}/10 ⭐</Badge>}
            {t.status === "pending" && <Badge color={COLORS.coral}>Pendiente</Badge>}
            {t.status === "submitted" && <Badge color={COLORS.amber}>Entregado</Badge>}
          </div>
        ))}
      </Card>
    </div>
  );
};

// ─── COURSES SECTION ──────────────────────────────────────────────────────────
const CoursesSection = ({ role }) => {
  const [selected, setSelected] = useState(null);

  if (selected) {
    return (
      <div>
        <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: COLORS.primary, fontWeight: 700, cursor: "pointer", marginBottom: 16, fontSize: 14, display: "flex", alignItems: "center", gap: 4 }}>← Volver a Cursos</button>
        <div style={{ display: "flex", gap: 12, marginBottom: 24, alignItems: "center" }}>
          <div style={{ fontSize: 44, background: selected.color + "15", borderRadius: 14, padding: 12 }}>{selected.icon}</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 22 }}>{selected.title}</div>
            <div style={{ color: COLORS.textMuted, fontSize: 14 }}>{selected.subject} • {selected.level} • {selected.students} alumnos</div>
          </div>
          {(role === "admin" || role === "teacher") && <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <Btn variant="teal" icon="➕">Nueva Lección</Btn>
            <Btn variant="ghost" icon="⚙️">Configurar</Btn>
          </div>}
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 14 }}>Lecciones</div>
          {MOCK_LESSONS.map((lesson, i) => (
            <Card key={lesson.id} style={{ marginBottom: 12, padding: 18, opacity: lesson.status === "locked" ? 0.6 : 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: lesson.status === "completed" ? COLORS.green : lesson.status === "in_progress" ? selected.color : COLORS.border,
                  display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14, flexShrink: 0
                }}>
                  {lesson.status === "completed" ? "✓" : lesson.status === "locked" ? "🔒" : i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{lesson.title}</div>
                  <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{lesson.objective}</div>
                  <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                    {lesson.hasVideo && <Badge color={COLORS.primary}>📹 Video</Badge>}
                    {lesson.hasActivity && <Badge color={COLORS.teal}>✋ Manipulativo</Badge>}
                    {lesson.hasGame && <Badge color={COLORS.violet}>🎮 Juego</Badge>}
                    <Badge color={COLORS.textMuted}>⏱ {lesson.duration}</Badge>
                  </div>
                </div>
                <Btn variant={lesson.status === "locked" ? "ghost" : "primary"} size="sm" disabled={lesson.status === "locked"}>
                  {lesson.status === "completed" ? "Revisar" : lesson.status === "in_progress" ? "Continuar" : "Bloqueado"}
                </Btn>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ fontWeight: 800, fontSize: 22 }}>Cursos</div>
        {(role === "admin" || role === "teacher") && <Btn variant="primary" icon="➕">Nuevo Curso</Btn>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 18 }}>
        {MOCK_COURSES.map(c => (
          <Card key={c.id} hover onClick={() => setSelected(c)} style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ background: `linear-gradient(135deg, ${c.color}, ${c.color}99)`, padding: "20px 20px 16px", position: "relative" }}>
              <div style={{ position: "absolute", right: 16, top: 12, opacity: 0.2, fontSize: 60 }}>{c.icon}</div>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{c.icon}</div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 17 }}>{c.title}</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12, marginTop: 4 }}>{c.subject} • {c.level}</div>
            </div>
            <div style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 13, color: COLORS.textMuted }}>
                <span>👥 {c.students} alumnos</span>
                <span>📖 {c.lessons} lecciones</span>
              </div>
              <ProgressBar value={c.progress} color={c.color} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 12 }}>
                <span style={{ color: COLORS.textMuted }}>Progreso general</span>
                <span style={{ fontWeight: 700, color: c.color }}>{c.progress}%</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── STUDENTS SECTION ─────────────────────────────────────────────────────────
const StudentsSection = ({ role }) => (
  <div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <div style={{ fontWeight: 800, fontSize: 22 }}>Alumnos</div>
      {role === "admin" && <Btn variant="primary" icon="➕">Nuevo Alumno</Btn>}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
      {MOCK_STUDENTS.map(s => (
        <Card key={s.id} hover style={{ padding: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <Avatar initials={s.avatar} size={44} color={COLORS.primary} />
            <div>
              <div style={{ fontWeight: 800, fontSize: 15 }}>{s.name}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>{s.grade} • {s.age} años</div>
            </div>
          </div>
          {s.needs.length > 0 && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
              {s.needs.map(n => <Badge key={n} color={COLORS.violet}>{n}</Badge>)}
            </div>
          )}
          <div style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
              <span style={{ color: COLORS.textMuted }}>Progreso</span>
              <span style={{ fontWeight: 700 }}>{s.progress}%</span>
            </div>
            <ProgressBar value={s.progress} color={COLORS.primary} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 13, color: COLORS.amber }}>🏆 {s.badges} insignias</div>
            {s.therapist && <Badge color={COLORS.teal} size="sm">🧠 {s.therapist}</Badge>}
          </div>
          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <Btn variant="secondary" size="sm" fullWidth>Ver Perfil</Btn>
            <Btn variant="ghost" size="sm" fullWidth>Portafolio</Btn>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// ─── TASKS SECTION ────────────────────────────────────────────────────────────
const TasksSection = ({ role }) => (
  <div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <div style={{ fontWeight: 800, fontSize: 22 }}>Tareas</div>
      {(role === "teacher") && <Btn variant="teal" icon="➕">Nueva Tarea</Btn>}
    </div>
    <div style={{ display: "grid", gap: 12 }}>
      {MOCK_TASKS.map(t => {
        const statusColor = t.status === "graded" ? COLORS.green : t.status === "submitted" ? COLORS.amber : COLORS.coral;
        const statusLabel = t.status === "graded" ? "Calificado" : t.status === "submitted" ? "Entregado" : "Pendiente";
        return (
          <Card key={t.id} style={{ padding: "16px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 28, background: statusColor + "15", borderRadius: 10, padding: 8 }}>
                {t.type === "quiz" ? "❓" : t.type === "evidence" ? "📸" : t.type === "reading" ? "📖" : "📝"}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t.title}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{t.course} • {t.points} puntos</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <Badge color={statusColor}>{statusLabel}</Badge>
                {t.grade && <div style={{ fontWeight: 800, fontSize: 18, color: COLORS.green, marginTop: 4 }}>{t.grade}/10</div>}
                <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 4 }}>📅 {t.dueDate}</div>
              </div>
              {role === "teacher" && t.status === "submitted" && (
                <Btn variant="teal" size="sm" icon="✏️">Calificar</Btn>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  </div>
);

// ─── AGENDA SECTION ───────────────────────────────────────────────────────────
const AgendaSection = () => {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie"];
  const hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: 22, marginBottom: 20 }}>📅 Agenda</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 20 }}>
        <div>
          <Card>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Próximos Eventos</div>
            {MOCK_AGENDA.map(a => (
              <div key={a.id} style={{
                padding: "12px 14px", borderRadius: 12, marginBottom: 8,
                background: a.color + "10", borderLeft: `3px solid ${a.color}`
              }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{a.title}</div>
                <div style={{ fontSize: 12, color: a.color, fontWeight: 600, marginTop: 2 }}>📅 {a.date} • {a.time}</div>
              </div>
            ))}
            <Btn variant="primary" fullWidth icon="➕" style={{ marginTop: 12 }}>Nuevo Evento</Btn>
          </Card>
        </div>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Vista Semanal</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr>
                  <th style={{ padding: "8px 12px", color: COLORS.textMuted, fontWeight: 600, textAlign: "left", width: 60 }}>Hora</th>
                  {days.map(d => <th key={d} style={{ padding: "8px 12px", color: COLORS.text, fontWeight: 700 }}>{d}</th>)}
                </tr>
              </thead>
              <tbody>
                {hours.map(h => (
                  <tr key={h} style={{ borderTop: `1px solid ${COLORS.border}` }}>
                    <td style={{ padding: "10px 12px", color: COLORS.textMuted, fontWeight: 600 }}>{h}</td>
                    {days.map((d, i) => {
                      const event = i === 0 && h === "09:00" ? { title: "Matemáticas", color: COLORS.primary }
                        : i === 1 && h === "10:00" ? { title: "Lectura", color: COLORS.teal }
                          : i === 2 && h === "09:00" ? { title: "Ciencias", color: COLORS.violet }
                            : i === 3 && h === "11:00" ? { title: "Terapia Sofía", color: COLORS.coral }
                              : null;
                      return (
                        <td key={d} style={{ padding: "4px 6px" }}>
                          {event && (
                            <div style={{ background: event.color + "20", borderRadius: 6, padding: "6px 8px", borderLeft: `3px solid ${event.color}`, fontSize: 11, fontWeight: 700, color: event.color }}>{event.title}</div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ─── REPORTS SECTION ──────────────────────────────────────────────────────────
const ReportsSection = ({ role }) => (
  <div>
    <div style={{ fontWeight: 800, fontSize: 22, marginBottom: 20 }}>📊 Reportes</div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
      <StatCard label="Promedio General" value="7.8" icon="📈" color={COLORS.teal} trend="+0.3 este bimestre" />
      <StatCard label="Asistencia Promedio" value="94%" icon="📅" color={COLORS.primary} />
    </div>
    <div style={{ display: "grid", gap: 14 }}>
      {MOCK_STUDENTS.map(s => (
        <Card key={s.id} style={{ padding: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Avatar initials={s.avatar} size={40} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>{s.name}</div>
              <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
                {MOCK_COURSES.slice(0, 3).map((c, i) => (
                  <div key={c.id}>
                    <div style={{ fontSize: 11, color: COLORS.textMuted }}>{c.subject}</div>
                    <div style={{ fontWeight: 800, color: COLORS.primary, fontSize: 18 }}>{7 + i * 0.5 + (s.progress / 100)}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ marginBottom: 8 }}>
                <ProgressBar value={s.progress} color={COLORS.primary} />
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>{s.progress}% progreso</div>
              </div>
              <Btn variant="ghost" size="sm" icon="📄">Ver Reporte</Btn>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// ─── MESSAGES SECTION ─────────────────────────────────────────────────────────
const MessagesSection = () => {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([
    { from: "Mtra. Ana García", text: "Hola! Quería comentarles que Sofía hizo un trabajo excelente con los bloques Base 10 hoy 🌟", time: "10:30", me: false },
    { from: "Familia Hernández", text: "¡Muchas gracias! En casa también practicamos. ¿Tiene tarea para mañana?", time: "10:45", me: true },
    { from: "Mtra. Ana García", text: "Sí, tiene que completar la ficha de comparación de números. La pueden descargar en la sección de tareas.", time: "10:47", me: false },
  ]);

  return (
    <div>
      <div style={{ fontWeight: 800, fontSize: 22, marginBottom: 20 }}>💬 Mensajes</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 20 }}>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "14px 16px", borderBottom: `1px solid ${COLORS.border}`, fontWeight: 700 }}>Conversaciones</div>
          {[
            { name: "Mtra. Ana García", last: "Sofía hizo un trabajo...", time: "10:30", unread: 1 },
            { name: "Lic. Pedro Martínez", last: "Nuevo reporte disponible", time: "Ayer", unread: 0 },
            { name: "Administración IDEA", last: "Recordatorio: Reunión...", time: "Ayer", unread: 2 },
          ].map((c, i) => (
            <div key={i} style={{
              padding: "12px 16px", borderBottom: `1px solid ${COLORS.border}`,
              background: i === 0 ? COLORS.primaryLight : "transparent",
              cursor: "pointer", display: "flex", alignItems: "center", gap: 10
            }}>
              <Avatar initials={c.name.split(" ").map(w => w[0]).join("").slice(0, 2)} size={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{c.last.slice(0, 25)}...</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: COLORS.textMuted }}>{c.time}</div>
                {c.unread > 0 && <div style={{ background: COLORS.primary, color: "#fff", borderRadius: "50%", width: 18, height: 18, fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 4, marginLeft: "auto" }}>{c.unread}</div>}
              </div>
            </div>
          ))}
        </Card>
        <Card style={{ padding: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}`, fontWeight: 700, display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar initials="AG" size={32} color={COLORS.teal} />
            Mtra. Ana García
          </div>
          <div style={{ flex: 1, padding: 16, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, minHeight: 300 }}>
            {chat.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.me ? "flex-end" : "flex-start" }}>
                <div style={{
                  maxWidth: "70%", padding: "10px 14px", borderRadius: m.me ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                  background: m.me ? COLORS.primary : COLORS.bg, color: m.me ? "#fff" : COLORS.text,
                  fontSize: 14, border: !m.me ? `1px solid ${COLORS.border}` : "none"
                }}>
                  {!m.me && <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.teal, marginBottom: 4 }}>{m.from}</div>}
                  {m.text}
                  <div style={{ fontSize: 10, opacity: 0.7, marginTop: 4, textAlign: "right" }}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: 12, borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 8 }}>
            <input value={msg} onChange={e => setMsg(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && msg.trim()) { setChat(prev => [...prev, { from: "Tú", text: msg, time: "Ahora", me: true }]); setMsg(""); } }}
              placeholder="Escribe un mensaje..."
              style={{ flex: 1, padding: "10px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 14, outline: "none" }}
            />
            <button onClick={() => { if (msg.trim()) { setChat(prev => [...prev, { from: "Tú", text: msg, time: "Ahora", me: true }]); setMsg(""); } }}
              style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 10, padding: "10px 16px", cursor: "pointer", fontSize: 18 }}>➤</button>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ─── NOTIFICATIONS PANEL ──────────────────────────────────────────────────────
const NotifPanel = ({ onClose }) => (
  <div style={{ position: "fixed", top: 64, right: 20, width: 360, background: "#fff", borderRadius: 16, boxShadow: "0 12px 40px rgba(0,0,0,0.15)", border: `1px solid ${COLORS.border}`, zIndex: 200, overflow: "hidden" }}>
    <div style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ fontWeight: 800, fontSize: 15 }}>🔔 Notificaciones</div>
      <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.textMuted, fontSize: 16 }}>✕</button>
    </div>
    {MOCK_NOTIFICATIONS.map(n => (
      <div key={n.id} style={{
        padding: "12px 18px", borderBottom: `1px solid ${COLORS.border}`,
        background: n.read ? "#fff" : COLORS.primaryLight,
        display: "flex", gap: 12, alignItems: "flex-start"
      }}>
        <div style={{ fontSize: 22, flexShrink: 0 }}>{n.icon}</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: n.read ? 500 : 700 }}>{n.text}</div>
          <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 3 }}>{n.time}</div>
        </div>
        {!n.read && <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.primary, flexShrink: 0, marginTop: 4 }} />}
      </div>
    ))}
  </div>
);

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin }) => {
  const [selected, setSelected] = useState(null);

  const roles = [
    { key: "admin", label: "Administrador", icon: "🏛️", color: COLORS.primary, desc: "Gestión institucional" },
    { key: "teacher", label: "Maestro/a", icon: "👩‍🏫", color: COLORS.teal, desc: "Clases y alumnos" },
    { key: "therapist", label: "Terapeuta", icon: "🧠", color: COLORS.violet, desc: "Seguimiento terapéutico" },
    { key: "parent", label: "Familia", icon: "👨‍👩‍👧", color: COLORS.coral, desc: "Seguimiento del alumno" },
    { key: "student", label: "Alumno/a", icon: "🎒", color: COLORS.amber, desc: "Mi espacio de aprendizaje" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, #0F172A 0%, #1E3A5F 50%, #0F172A 100%)`, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ maxWidth: 600, width: "100%" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 56, marginBottom: 8 }}>🌟</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: "#fff", letterSpacing: -1 }}>IDEA Academy</div>
          <div style={{ fontSize: 16, color: "rgba(255,255,255,0.6)", marginTop: 6 }}>Espacio y Psicopedagogía • Plataforma Educativa</div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 8 }}>✨ "No solo veo, hago"</div>
        </div>

        <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 20, padding: 28, border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(12px)" }}>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, marginBottom: 18, textAlign: "center", fontWeight: 600 }}>Selecciona tu rol para ingresar</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: 12, marginBottom: 24 }}>
            {roles.map(r => (
              <button key={r.key} onClick={() => setSelected(r.key)} style={{
                background: selected === r.key ? r.color + "30" : "rgba(255,255,255,0.05)",
                border: selected === r.key ? `2px solid ${r.color}` : "2px solid rgba(255,255,255,0.1)",
                borderRadius: 14, padding: "16px 8px", cursor: "pointer", textAlign: "center",
                transition: "all 0.2s", transform: selected === r.key ? "scale(1.04)" : "scale(1)"
              }}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>{r.icon}</div>
                <div style={{ color: selected === r.key ? r.color : "rgba(255,255,255,0.7)", fontWeight: 700, fontSize: 12 }}>{r.label}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, marginTop: 2 }}>{r.desc}</div>
              </button>
            ))}
          </div>
          <button onClick={() => selected && onLogin(selected)} disabled={!selected} style={{
            width: "100%", background: selected ? `linear-gradient(135deg, ${roles.find(r => r.key === selected)?.color || COLORS.primary}, ${COLORS.violet})` : "rgba(255,255,255,0.1)",
            color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontSize: 16, fontWeight: 800,
            cursor: selected ? "pointer" : "not-allowed", opacity: selected ? 1 : 0.5,
            transition: "all 0.2s", boxShadow: selected ? "0 4px 20px rgba(0,0,0,0.3)" : "none"
          }}>
            {selected ? `Entrar como ${roles.find(r => r.key === selected)?.label}` : "Selecciona un rol para continuar"} {selected ? "→" : ""}
          </button>
        </div>
        <div style={{ textAlign: "center", marginTop: 16, color: "rgba(255,255,255,0.3)", fontSize: 12 }}>© 2024 IDEA Academy • Todos los derechos reservados</div>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function IDEAAcademy({ initialRole = null, currentUser = null, onRealLogout = null } = {}) {
  const [loggedIn, setLoggedIn] = useState(Boolean(initialRole));
  const [role, setRole] = useState(initialRole);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [showAI, setShowAI] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: 'Nunito', sans-serif; background: ${COLORS.bg}; color: ${COLORS.text}; }
      ::-webkit-scrollbar { width: 6px; height: 6px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 3px; }
      @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    setLoggedIn(true);
    setActiveSection("dashboard");
  };

  if (!loggedIn) return <LoginScreen onLogin={handleLogin} />;

  const user = currentUser || MOCK_USERS[role] || MOCK_USERS.admin;

  const sectionTitles = {
    dashboard: "Dashboard", courses: "Cursos", students: "Alumnos", teachers: "Maestros",
    therapists: "Terapeutas", tasks: "Tareas", reports: "Reportes", agenda: "Agenda",
    messages: "Mensajes", resources: "Recursos", sessions: "Sesiones", badges: "Mis Logros",
    progress: "Progreso", portfolio: "Portafolio", settings: "Configuración",
  };

  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":
        if (role === "admin") return <AdminDashboard />;
        if (role === "teacher") return <TeacherDashboard />;
        if (role === "therapist") return <TherapistDashboard />;
        if (role === "parent") return <ParentDashboard />;
        if (role === "student") return <StudentDashboard user={user} />;
        return null;
      case "courses": return <CoursesSection role={role} />;
      case "students": return <StudentsSection role={role} />;
      case "tasks": return <TasksSection role={role} />;
      case "reports": return <ReportsSection role={role} />;
      case "agenda": return <AgendaSection />;
      case "messages": return <MessagesSection />;
      case "badges": return (
        <div>
          <div style={{ fontWeight: 800, fontSize: 22, marginBottom: 20 }}>🏆 Mis Logros</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 16 }}>
            {MOCK_BADGES.map(b => (
              <Card key={b.id} style={{ textAlign: "center", padding: 24, opacity: b.earned ? 1 : 0.4 }}>
                <div style={{ fontSize: 48, marginBottom: 10 }}>{b.icon}</div>
                <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 6 }}>{b.name}</div>
                <Badge color={b.earned ? COLORS.amber : COLORS.textMuted}>{b.earned ? "¡Obtenida! ⭐" : "Por ganar"}</Badge>
              </Card>
            ))}
          </div>
        </div>
      );
      default: return (
        <Card style={{ padding: 40, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🚀</div>
          <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 8 }}>Sección en Desarrollo</div>
          <div style={{ color: COLORS.textMuted }}>Esta funcionalidad estará disponible próximamente en IDEA Academy.</div>
        </Card>
      );
    }
  };

  const roleColors = { admin: COLORS.primary, teacher: COLORS.teal, therapist: COLORS.violet, parent: COLORS.coral, student: COLORS.amber };
  const unreadNotifs = MOCK_NOTIFICATIONS.filter(n => !n.read).length;

  const handleLogout = () => {
    if (onRealLogout) { onRealLogout(); return; }
    setLoggedIn(false);
    setRole(null);
    setActiveSection("dashboard");
    setShowAI(false);
    setShowNotif(false);
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", fontFamily: "'Nunito', sans-serif" }}>
      <Sidebar role={role} activeSection={activeSection} setActiveSection={setActiveSection} collapsed={sidebarCollapsed} user={user} onLogout={handleLogout} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <TopBar
          title={sectionTitles[activeSection] || "IDEA Academy"}
          user={user}
          onAIClick={() => setShowAI(true)}
          onNotifClick={() => setShowNotif(!showNotif)}
          notifCount={unreadNotifs}
          onCollapseToggle={() => setSidebarCollapsed(p => !p)}
        />
        <main style={{ flex: 1, overflow: "auto", padding: 24, background: COLORS.bg }}>
          {renderSection()}
        </main>
      </div>

      {showNotif && <NotifPanel onClose={() => setShowNotif(false)} />}
      {showAI && <AIAssistant onClose={() => setShowAI(false)} role={role} />}

      {/* Floating AI button */}
      {!showAI && (
        <button onClick={() => setShowAI(true)} style={{
          position: "fixed", bottom: 24, right: 24,
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.violet})`,
          color: "#fff", border: "none", borderRadius: 50, width: 56, height: 56,
          fontSize: 24, cursor: "pointer", zIndex: 500,
          boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>🤖</button>
      )}
    </div>
  );
}
