export default async function handler(req, res) {
  const key = process.env.CLIP_API_KEY;
  const secret = process.env.CLIP_API_SECRET;

  res.setHeader("Cache-Control", "no-store");

  if (!key || !secret) {
    return res.status(503).json({
      configurado: false
    });
  }

  return res.status(200).json({
    configurado: true,
    proveedor: "Clip",
    entorno: "Produccion",
    endpoint: "https://api.payclip.com/v2/checkout",
    mensaje: "Variables disponibles. Falta validar con Clip."
  });
}
       
