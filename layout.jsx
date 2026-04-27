export const metadata = {
  title: "IDEA Academy LMS",
  description: "Plataforma educativa inclusiva IDEA Academy"
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
