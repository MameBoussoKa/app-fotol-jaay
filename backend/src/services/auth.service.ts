import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.js";
import { authRepository } from "../repositories/auth.repository.js";
import {
  AuthResponse,
  JwtPayload,
  LoginCredentials,
  RegisterCredentials,
} from "../types/auth.types.js";

class AuthService {
  private prisma = new PrismaClient();

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return authRepository.login(credentials);
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const { firstName, lastName, email, password, role } = credentials;

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new Error("Un utilisateur avec cet email existe déjà");
    }

    // Hacher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer l'utilisateur
    const newUser = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        role,
      },
    });

    // Préparer le payload JWT
    const payload: JwtPayload = {
      id: newUser.id,
    };

    // Générer les tokens
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Retourner la réponse
    return {
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(refreshToken: string): Promise<{ accessToken: string }> {
    // Vérifie et décode le refreshToken (à adapter selon ta logique JWT)
    // Exemple basique :
    const payload = verifyRefreshToken(refreshToken); // À implémenter ou importer
    if (!payload) {
      throw new Error("refresh token invalide");
    }
    // Create clean payload with only the id for new access token
    const cleanPayload: JwtPayload = { id: payload.id };
    const accessToken = generateAccessToken(cleanPayload);
    return { accessToken };
  }

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
      },
    });
    return user;
  }
}

export const authService = new AuthService();
