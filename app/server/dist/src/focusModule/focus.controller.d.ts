import { FocusService } from './focus.service';
export declare class FocusController {
    private readonly focusService;
    constructor(focusService: FocusService);
    focus(req: any, body: any): Promise<any>;
    findAll(req: any, page: number): Promise<any>;
}
