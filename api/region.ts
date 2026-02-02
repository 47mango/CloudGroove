// /pages/api/region.ts
import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { lng, lat } = req.query;
  if (!lng || !lat) return res.status(400).json({ error: "lng, lat required" });

  const url =
    `https://dapi.kakao.com/v2/local/geo/coord2regioncode.json?x=${lng}&y=${lat}&input_coord=WGS84`;

  const r = await fetch(url, {
    headers: { Authorization: `KakaoAK ${process.env.KAKAO_REST_KEY}` },
  });

  const data = await r.json();
  res.status(200).json(data);
}
