export interface LoginDto {
    username: string;
    password: string;
}
export interface UserInfo extends LoginDto {
    id: number;
}
