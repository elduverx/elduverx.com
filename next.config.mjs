/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // El español vive en la raíz (/, /privacy…) pero las rutas internas están bajo /es.
  // Estas reescrituras lo traducen sin cambiar la URL que ve el visitante.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/es" },
        { source: "/privacy", destination: "/es/privacy" },
        { source: "/privacy-policy", destination: "/es/privacy-policy" },
        { source: "/teleprompter", destination: "/es/teleprompter" },
      ],
    };
  },

  async redirects() {
    return [
      // La URL canónica del español no lleva prefijo.
      { source: "/es", destination: "/", permanent: true },
      // (la imagen Open Graph del español sí vive en /es/opengraph-image)
      { source: "/es/:path((?!opengraph-image).+)", destination: "/:path", permanent: true },
      // Las páginas legales y de soporte de las apps solo existen en español.
      { source: "/en/:page(privacy|privacy-policy|teleprompter)", destination: "/:page", permanent: false },

      // URLs de la web anterior (plantilla) que ya no existen: se redirigen
      // para no dejar enlaces rotos ni perder posicionamiento.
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
