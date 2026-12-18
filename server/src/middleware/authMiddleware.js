import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";

export function protect(req, _res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new ApiError(401, "Authentication required", "UNAUTHORIZED"));
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET || "dev_access_secret");
    req.user = { id: decoded.id, email: decoded.email, role: decoded.role };
    next();
  } catch {
    return next(new ApiError(401, "Invalid or expired token", "TOKEN_INVALID"));
  }
}
