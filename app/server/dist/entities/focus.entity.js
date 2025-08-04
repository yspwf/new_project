"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserTasks = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let UserTasks = class UserTasks extends base_entity_1.BaseEntity {
};
__decorate([
    (0, typeorm_1.Column)({ type: 'int', comment: '用户ID（关联users表）' }),
    __metadata("design:type", Number)
], UserTasks.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', comment: '任务ID（关联tasks表)' }),
    __metadata("design:type", Number)
], UserTasks.prototype, "taskId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', comment: '关联类型：1-创建人，2-负责人，3-抄送人', nullable: true }),
    __metadata("design:type", Number)
], UserTasks.prototype, "relationType", void 0);
UserTasks = __decorate([
    (0, typeorm_1.Entity)('user_tasks')
], UserTasks);
exports.UserTasks = UserTasks;
//# sourceMappingURL=focus.entity.js.map