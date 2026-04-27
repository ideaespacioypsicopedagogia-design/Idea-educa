# IDEA Academy LMS - App real para Vercel + Supabase

Esta carpeta convierte el prototipo `idea-academy-lms.jsx` en una app Next.js desplegable en Vercel, con:

- Login real con Supabase Auth.
- Perfiles por rol: admin, teacher, therapist, parent, student.
- Estructura de base de datos para cursos, lecciones, tareas, evidencias, reportes terapéuticos, agenda y mensajes.
- Storage para subir fotos, PDFs y documentos.
- Ruta segura `/api/assistant` para conectar Claude sin exponer la API key en el navegador.

## 1. Crear proyecto Supabase

1. Entra a Supabase y crea un proyecto.
2. Copia `Project URL` y `anon public key`.
3. Abre `SQL Editor` y ejecuta el archivo: `supabase/schema.sql`.

## 2. Configurar variables de entorno

Copia `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Llena:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
ANTHROPIC_API_KEY=...
```

## 3. Instalar y probar local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## 4. Desplegar en Vercel

1. Sube esta carpeta a GitHub.
2. En Vercel: New Project > importa el repo.
3. Agrega las mismas variables de entorno.
4. Deploy.

## 5. Próximo paso recomendado

El componente principal conserva el diseño original con datos mock para no romper la interfaz. El siguiente paso es reemplazar gradualmente `MOCK_COURSES`, `MOCK_TASKS`, `MOCK_STUDENTS`, etc. por consultas a Supabase.

Orden sugerido:

1. Conectar cursos reales.
2. Conectar lecciones reales.
3. Conectar tareas reales.
4. Integrar `EvidenceUploader` dentro de la sección de tareas del alumno/padre.
5. Conectar reportes terapéuticos.
6. Conectar agenda y mensajes.
7. Agregar Stripe.
