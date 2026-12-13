/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // URLs de la web anterior (plantilla) que ya no existen: se redirigen
  // para no dejar enlaces rotos ni perder posicionamiento.
  async redirects() {
    return [
      { source: "/dashboard", destination: "/", permanent: true },
      { source: "/work", destination: "/#proyectos", permanent: true },
      { source: "/aboutme", destination: "/#sobre-mi", permanent: true },
      { source: "/stack", destination: "/#sobre-mi", permanent: true },
      { source: "/experience", destination: "/#sobre-mi", permanent: true },
      { source: "/contact", destination: "/#contacto", permanent: true },
      { source: "/packs/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
