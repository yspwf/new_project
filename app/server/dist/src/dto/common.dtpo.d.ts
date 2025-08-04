export interface Response {
    code: number;
    message: string;
    data?: Array<any> | Object | null;
}
