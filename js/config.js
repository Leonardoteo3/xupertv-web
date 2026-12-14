/**
 * Configuración pública de XuperTV Web.
 *
 * Si el portal bloquea CORS desde el navegador (lo normal),
 * despliega el worker de Cloudflare (carpeta /worker) y pega aquí su URL.
 *
 * Ejemplo:
 *   proxyBase: "https://xupertv-proxy.TU_USUARIO.workers.dev"
 *
 * Déjalo vacío ("") para intentar conexión directa.
 */
window.XUPER_CONFIG = {
  proxyBase: "https://xuper-web.101112isa.workers.dev/",
  // Fuente de sesiones de respaldo (seeds). Si falla, portal.js prueba las demás.
  seedsUrl: "https://raw.githubusercontent.com/cristianco7/XUPER-HYDRA-PORT-WEBOS/seeds/seeds.json",
  // Respaldo: cuenta compartida del cliente webOS (credenciales públicas).
  // Puedes sustituirla por tu propia cuenta: passwordMd5 = MD5(password + "cloudstream").
  sharedAccount: {
    email: "kinoplayer@outlook.es",
    passwordMd5: "bd4e1615cb694654ff08bdb068864219"
  }
};
