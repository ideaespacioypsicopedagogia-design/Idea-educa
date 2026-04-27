"use client";

import { useEffect, useState } from "react";
import { createBrowserSupabaseClient } from "../lib/supabaseClient";
import IDEAAcademy from "./IDEAAcademy";

const ROLE_LABELS = {
  admin: "Administrador",
  teacher: "Maestro/a",
  therapist: "Terapeuta",
  parent: "Familia",
  student: "Alumno/a"
};

export default function AuthGate() {
  const supabase = createBrowserSupabaseClient();
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("student");
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");

  async function loadProfile(activeSession) {
    if (!activeSession?.user) {
      setProfile(null);
      return;
    }
    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, role, avatar, email")
      .eq("id", activeSession.user.id)
      .single();

    if (error) {
      setProfile({
        id: activeSession.user.id,
        name: activeSession.user.email,
        email: activeSession.user.email,
        role: "student",
        avatar: "IA"
      });
    } else {
      setProfile({
        id: data.id,
        name: data.full_name || data.email,
        email: data.email,
        role: data.role,
        avatar: data.avatar || initials(data.full_name || data.email)
      });
    }
  }

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session);
      await loadProfile(data.session);
      setLoading(false);
    });
    const { data: subscription } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      setSession(newSession);
      await loadProfile(newSession);
    });
    return () => subscription.subscription.unsubscribe();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) return setError(error.message);
      if (data.user) {
        const { error: profileError } = await supabase.from("profiles").upsert({
          id: data.user.id,
          full_name: name || email,
          email,
          role,
          avatar: initials(name || email)
        });
        if (profileError) setError(profileError.message);
      }
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
  }

  async function logout() {
    await supabase.auth.signOut();
    setSession(null);
    setProfile(null);
  }

  if (loading) return <Centered>Preparando IDEA Academy...</Centered>;

  if (session && profile) {
    return <IDEAAcademy initialRole={profile.role} currentUser={profile} onRealLogout={logout} />;
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#0F172A,#1E3A5F,#0F172A)", padding: 20, fontFamily: "Nunito, sans-serif" }}>
      <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: 420, background: "white", borderRadius: 24, padding: 28, boxShadow: "0 20px 60px rgba(0,0,0,.25)" }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 48 }}>🌟</div>
          <h1 style={{ margin: 0, color: "#0F172A" }}>IDEA Academy</h1>
          <p style={{ color: "#64748B" }}>Acceso seguro a la plataforma</p>
        </div>
        {mode === "signup" && (
          <>
            <label>Nombre completo</label>
            <input value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} placeholder="Rocío Martínez" />
            <label>Rol</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} style={inputStyle}>
              {Object.entries(ROLE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </>
        )}
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} type="email" required placeholder="usuario@ideaeduca.com" />
        <label>Contraseña</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} type="password" required minLength={6} />
        {error && <p style={{ color: "#E11D48", fontWeight: 700 }}>{error}</p>}
        <button type="submit" style={buttonStyle}>{mode === "login" ? "Entrar" : "Crear cuenta"}</button>
        <button type="button" onClick={() => setMode(mode === "login" ? "signup" : "login")} style={{ ...buttonStyle, background: "#EFF6FF", color: "#2563EB", marginTop: 10 }}>
          {mode === "login" ? "Crear usuario de prueba" : "Ya tengo cuenta"}
        </button>
      </form>
    </div>
  );
}

function initials(value = "IA") {
  return value.split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase();
}

function Centered({ children }) {
  return <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "Nunito, sans-serif" }}>{children}</div>;
}

const inputStyle = { width: "100%", padding: "12px 14px", margin: "6px 0 14px", borderRadius: 12, border: "1px solid #E2E8F0", fontSize: 15 };
const buttonStyle = { width: "100%", padding: 14, borderRadius: 12, border: 0, background: "#2563EB", color: "white", fontWeight: 800, cursor: "pointer" };
