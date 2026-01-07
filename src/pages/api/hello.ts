// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

type ApiResponse = {
  status: string;
  message: string;
  version: string;
  timestamp: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>,
) {
  res.status(200).json({
    status: "operational",
    message: "FlyStories.info API is running successfully",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
}