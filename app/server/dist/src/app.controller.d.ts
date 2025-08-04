import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getDzm(query: Record<string, any>): string;
    getDzm1(query: Record<string, any>): Record<string, any>;
    getHello(): string;
}
