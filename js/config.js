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
  },
  // Protocolo del cliente webOS (XuperTV 3.1.86, WiwyXuper 49920).
  // Requiere worker que reenvíe X-Request-Trace y X-Client-Meta (ver worker/worker.js).
  portalKey: "db5ddfdb869cff5e1beffe1cd37fdadb4f7fdfcdde69dd5b",
  apkVersion: "49920",
  apkVerHeader: "49920",
  spkgVer: "2024-12-06 10:43:45_33_13_",
  clientMetaSalt: "213f24ac-14b7-4c03-a209-383ead1b014f",
  fixedReserve1: "583442714b345572434a4d5769637461545a735936413d3d",
  fixedDrmId: "0iSGEyv2EqiS/nqI/I3hqdu12irw5Q3/uqrWvRFx9bM=",
  sdkVer: 33,
  hosts: [
    "edastu.udigkkrc.com", "brkhzs.udigkkrc.com", "mptec.dhkrxuzcy.com",
    "ftmrmy.jdfey0cd.com", "fuxok.nguvmqhpk.com", "eajmnp.hcgv1dt8.com",
    "hinumz.a878kkoyc.com", "krdwvd.swcaw7qx.com",
    "osuhk.m3x8o50te.com", "oogoy.f30c96w8.com"
  ]
};
