import { registerAs } from '@nestjs/config';
​
export interface JwtConfig {
  secret: string;
  expiresIn: string;
  refreshSecret: string;
  refreshExpiresIn: string;
  cookieSecure: boolean;
  cookieHttpOnly: boolean;
}
​
export default registerAs('jwt', () => ({
  secret: process.env['JWT_SECRET'],
  expiresIn: process.env['JWT_EXPIRES_IN'],
  refreshExpiresIn: process.env['JWT_REFRESH_EXPIRES_IN'],
  cookieSecure: process.env['JWT_COOKIE_SECURE'],
  cookieHttpOnly: process.env['JWT_COOKIE_HTTPONLY'],
}));
