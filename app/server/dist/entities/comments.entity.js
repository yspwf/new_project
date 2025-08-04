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
exports.Comments = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let Comments = class Comments extends base_entity_1.BaseEntity {
};
__decorate([
    (0, typeorm_1.Column)({ type: 'int', comment: '用户ID（关联users表）' }),
    __metadata("design:type", Number)
], Comments.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', comment: '任务ID（关联tasks表)' }),
    __metadata("design:type", Number)
], Comments.prototype, "taskId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', comment: '评论' }),
    __metadata("design:type", String)
], Comments.prototype, "message", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', comment: '父ID' }),
    __metadata("design:type", Number)
], Comments.prototype, "parentId", void 0);
Comments = __decorate([
    (0, typeorm_1.Entity)('comments')
], Comments);
exports.Comments = Comments;
//# sourceMappingURL=comments.entity.js.map