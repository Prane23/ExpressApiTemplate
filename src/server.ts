import express, { Request, Response } from "express";

const app = express();
const PORT = 3009;

app.get("/ping", (_req: Request, res: Response) => {
  res.json({ message: "pong" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));