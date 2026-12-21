export default async function handler(req, res) {
  const key = process.env.CLIP_API_KEY;
  const secret = process.env.CLIP_API_SECRET;

  res.setHeader("Cache-Control", "no-store");

  if (!key || !secret) {
    return res.status(503).json({
      configurado: false
    });
  }

  const token = Buffer.from(
    `${key}:${secret}`
  ).toString("base64");

  try {
    const respuesta = await fetch(
      "https://api-gw.payclip.com/v1/transactions",
      {
        method: "GET",
        headers: {
          Authorization: `Basic ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json"
        }
      }
    );

    return res.status(200).json({
      conectado: respuesta.ok,
      estado: respuesta.status
    });
  } catch {
    return res.status(502).json({
      conectado: false
    });
  }
}
