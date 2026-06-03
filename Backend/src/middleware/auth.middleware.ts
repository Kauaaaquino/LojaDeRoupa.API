import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

export const authMiddleware = (req: any, res: Response, next: any) => {
  const token = req.headers.authorization?.split(" ")[1]

  if (!token) return res.status(401).json({ error: "Sem token" })

  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string)

    // ✅ Normaliza: aceita tanto { id } quanto { _id }
    req.user = {
      ...decoded,
      id: decoded.id || decoded._id
    }

    next()
  } catch {
    res.status(401).json({ error: "Token inválido" })
  }
}
