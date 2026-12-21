export default function handler(req, res) {
  const configurado = Boolean(
    process.env.CLIP_API_KEY &&
    process.env.CLIP_API_SECRET
  );

  return res.status(configurado ? 200 : 503).json({
    configurado
  });
}
