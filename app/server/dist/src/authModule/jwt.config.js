"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('jwt', () => ({
    secret: process.env['JWT_SECRET'],
    expiresIn: process.env['JWT_EXPIRES_IN'],
    refreshExpiresIn: process.env['JWT_REFRESH_EXPIRES_IN'],
    cookieSecure: process.env['JWT_COOKIE_SECURE'],
    cookieHttpOnly: process.env['JWT_COOKIE_HTTPONLY'],
}));
//# sourceMappingURL=jwt.config.js.map