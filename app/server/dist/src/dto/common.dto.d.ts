export interface Response {
    code: number;
    message: string;
    data?: Array<any> | Object | null;
    pagination?: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
