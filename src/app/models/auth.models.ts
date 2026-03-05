// These interfaces define the SHAPE of the data we exchange with the Auth API.
// Think of them as "contracts" — they tell TypeScript exactly what fields
// each object has, so you get autocomplete and error-checking.

// What we send when registering a new user
export interface RegisterDto {
  email: string;
  password: string;
  fullName: string;
}

// What we send when logging in
export interface LoginDto {
  email: string;
  password: string;
}

// What we send when refreshing an expired token
export interface RefreshTokenDto {
  accessToken: string;
  refreshToken: string;
}

// What the API sends back after login/register/refresh
export interface AuthResponseDto {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiration: string; // ISO date-time string
}
