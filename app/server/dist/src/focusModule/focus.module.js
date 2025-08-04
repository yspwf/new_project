"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FocusModule = void 0;
const common_1 = require("@nestjs/common");
const focus_controller_1 = require("./focus.controller");
const focus_service_1 = require("./focus.service");
const focus_entity_1 = require("../../entities/focus.entity");
const task_entity_1 = require("../../entities/task.entity");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_1 = require("@nestjs/jwt");
let FocusModule = class FocusModule {
};
FocusModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([focus_entity_1.UserTasks, task_entity_1.Task]),
        ],
        controllers: [focus_controller_1.FocusController],
        providers: [focus_service_1.FocusService, jwt_1.JwtService],
        exports: [jwt_1.JwtService]
    })
], FocusModule);
exports.FocusModule = FocusModule;
//# sourceMappingURL=focus.module.js.map