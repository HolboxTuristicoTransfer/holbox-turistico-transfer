export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).end();
  }

  const key = process.env.CLIP_API_KEY;
  const secret = process.env.CLIP_API_SECRET;

  if (!key || !secret) {
    return res.status(503).json({
      configurado: false
    });
  }

  const token = Buffer.from(
    `${key}:${secret}`
  ).toString("base64");

  const id = "b6432c80-7c05-4e55-9416-98c15ea91621";

  try {
    const respuesta = await fetch(
      `https://api.payclip.com/v2/checkout/${id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Basic ${token}`,
    Accept: "application/json",
"Content-Type": "application/json"
        }
      }
    );

    return res.status(200).json({
      configurado: true,
      conexionClip: respuesta.ok,
      codigoClip: respuesta.status
    });
  } catch {
    return res.status(502).json({
      conexionClip: false
    });
  }
}

       
