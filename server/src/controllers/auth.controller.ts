import { Request, Response } from "express";

export const login = (req: Request, res: Response) => {
  console.log(req.body);
  return res.json(req.body);
};
