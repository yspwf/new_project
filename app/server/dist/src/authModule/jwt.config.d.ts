export interface JwtConfig {
    secret: string;
    expiresIn: string;
    refreshSecret: string;
    refreshExpiresIn: string;
    cookieSecure: boolean;
    cookieHttpOnly: boolean;
}
declare const _default: (() => {
    secret: string | undefined;
    expiresIn: string | undefined;
    refreshExpiresIn: string | undefined;
    cookieSecure: string | undefined;
    cookieHttpOnly: string | undefined;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    secret: string | undefined;
    expiresIn: string | undefined;
    refreshExpiresIn: string | undefined;
    cookieSecure: string | undefined;
    cookieHttpOnly: string | undefined;
}>;
export default _default;
