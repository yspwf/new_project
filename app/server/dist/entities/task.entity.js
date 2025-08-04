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
exports.Task = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let Task = class Task extends base_entity_1.BaseEntity {
};
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, comment: '任务标题' }),
    __metadata("design:type", String)
], Task.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 250, comment: '任务描述' }),
    __metadata("design:type", String)
], Task.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', comment: '任务状态：0-待处理，1-进行中，2-已完成，3-已取消' }),
    __metadata("design:type", Number)
], Task.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', comment: '优先级：0-低，1-中，2-高' }),
    __metadata("design:type", Number)
], Task.prototype, "priority", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', comment: '负责人ID（关联用户表)' }),
    __metadata("design:type", Number)
], Task.prototype, "assigneeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', comment: '父ID' }),
    __metadata("design:type", Number)
], Task.prototype, "parentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', comment: '创建人ID（关联用户表）' }),
    __metadata("design:type", Number)
], Task.prototype, "creatorId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'datetime', comment: '截止时间', default: null }),
    __metadata("design:type", Date)
], Task.prototype, "dueTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'datetime', comment: '完成时间', default: null }),
    __metadata("design:type", Date)
], Task.prototype, "completedTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'datetime', comment: '删除时间', default: 'now()' }),
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Task.prototype, "deletedTime", void 0);
Task = __decorate([
    (0, typeorm_1.Entity)('tasks')
], Task);
exports.Task = Task;
//# sourceMappingURL=task.entity.js.map