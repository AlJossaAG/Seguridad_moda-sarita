import { apiFetch } from "./client";

export type LoginPayload = {
  correo: string;
  contrasena: string;
};

export type RegisterPayload = {
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno?: string;
  correo: string;
  contrasena: string;
};

export type LoginResponse = {
  requires2FA: boolean;
  tempToken?: string;
  accessToken?: string;
  refreshToken?: string;
  user?: {
    correo: string;
    tfaEnabled: boolean;
  };
  mensaje: string;
};

export const authApi = {
  register: (payload: RegisterPayload) =>
    apiFetch<{ mensaje: string; userId: string }>("/auth/register", {
      method: "POST",
      body: payload,
    }),

  login: (payload: LoginPayload) =>
    apiFetch<LoginResponse>("/auth/login", {
      method: "POST",
      body: payload,
    }),

  verify2FA: (payload: { tempToken: string; otpCode: string }) =>
    apiFetch<LoginResponse>("/auth/2fa-verify", {
      method: "POST",
      body: payload,
    }),

  magicLink: (payload: { correo: string }) =>
    apiFetch<{ mensaje: string }>("/auth/magic-link", {
      method: "POST",
      body: payload,
    }),

  verifyMagicLink: (payload: { token: string }) =>
    apiFetch<LoginResponse>("/auth/magic-verify", {
      method: "POST",
      body: payload,
    }),

  forgotPassword: (payload: { correo: string }) =>
    apiFetch<{ mensaje: string }>("/auth/forgot-password", {
      method: "POST",
      body: payload,
    }),

  resetPassword: (payload: { token: string; nuevaContrasena: string }) =>
    apiFetch<{ mensaje: string }>("/auth/reset-password", {
      method: "POST",
      body: payload,
    }),

  refreshToken: (payload: { refreshToken: string }) =>
    apiFetch<{ accessToken: string }>("/auth/refresh-token", {
      method: "POST",
      body: payload,
    }),

  logout: (payload?: { refreshToken?: string }) =>
    apiFetch<void>("/auth/logout", {
      method: "POST",
      body: payload ?? {},
    }),

  me: (token: string) =>
    apiFetch<{
      id?: string;
      correo?: string;
      email?: string;
      nombre?: string;
      rol?: string;
      permisos?: string[];
      sid?: string;
      tfa?: boolean;
    }>("/auth/me", {
      method: "GET",
      token,
    }),
  revokeAll: (token: string) =>
    apiFetch<{ mensaje: string }>("/auth/revoke-all", {
      method: "POST",
      token,
    }),
};
