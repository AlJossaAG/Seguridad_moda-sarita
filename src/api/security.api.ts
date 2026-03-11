import { apiFetch } from './client'

export type Setup2FAResponse = {
  otpauth_url: string
  mensaje?: string
}

export type Enable2FAResponse = {
  mensaje: string
}

export const securityApi = {
  setup2FA: (token: string) =>
    apiFetch<Setup2FAResponse>('/security/2fa/setup', {
      method: 'POST',
      token,
    }),

  enable2FA: (token: string, otpCode: string) =>
    apiFetch<Enable2FAResponse>('/security/2fa/enable', {
      method: 'POST',
      token,
      body: { token: otpCode },
    }),
}