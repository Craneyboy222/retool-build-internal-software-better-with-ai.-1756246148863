/* Authentication types */

/**
 * Represents the payload of a JWT.
 */
export interface JWTPayload {
  sub: string;
  exp: number;
  iat: number;
  role: string;
}

/**
 * Represents the response from the authentication endpoints.
 */
export interface AuthResponse {
  token: string;
  user: User;
}