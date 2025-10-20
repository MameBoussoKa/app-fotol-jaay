import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "../config/env.js";
import { Messages } from "../constants/messages.js";
import { StatusCodes } from "http-status-codes";
import { verifyAccessToken } from "../utils/jwt.js";
import { authService } from "../services/auth.service.js";

class AuthMiddleware {
  async authenticate(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ message: Messages.AUTH_HEADER_MISSING });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        code: StatusCodes.BAD_REQUEST,
        message: Messages.TOKEN_REQUIRED,
      });
    }

    try {
      const decoded = verifyAccessToken(token);
      // find user by id if needed
      const user = await authService.getProfile(decoded.id);
      if (!user) {
        return res.status(StatusCodes.UNAUTHORIZED).json({
          code: StatusCodes.UNAUTHORIZED,
          message: Messages.USER_NOT_FOUND,
        });
      }
      req.user = { id: user.id, role: user.role };
      next();
    } catch (error) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        code: StatusCodes.UNAUTHORIZED,
        message: Messages.TOKEN_INVALID_OR_EXPIRED,
      });
    }
  }

  async authorize(req: Request, res: Response, next: NextFunction) {
    const user = req.user;
    if (!user) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        code: StatusCodes.UNAUTHORIZED,
        message: Messages.USER_NOT_AUTHENTICATED_OR_PROFILE_MISSING,
      });
    }

    const roles = Array.isArray(req.body.roles)
      ? req.body.roles
      : [req.body.roles];
    if (!roles.includes(user.role)) {
      return res.status(StatusCodes.FORBIDDEN).json({
        code: StatusCodes.FORBIDDEN,
        message: Messages.ACCESS_FORBIDDEN_FOR_PROFILE,
      });
    }
    next();
  }
}

export const authMiddleware = new AuthMiddleware();
