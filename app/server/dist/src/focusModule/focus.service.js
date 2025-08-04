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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FocusService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const focus_entity_1 = require("../../entities/focus.entity");
const task_entity_1 = require("../../entities/task.entity");
let FocusService = class FocusService {
    constructor(userTasksRepository, taskRepository) {
        this.userTasksRepository = userTasksRepository;
        this.taskRepository = taskRepository;
    }
    async focus(userId, taskId) {
        return await this.userTasksRepository.save({ userId, taskId, relationType: 1 });
    }
    async findSelfAll(userId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [follows, total] = await this.userTasksRepository.findAndCount({
            skip,
            take: limit,
            where: {
                userId
            },
            order: {
                id: "DESC"
            }
        });
        const taskIds = follows.map(task => task.taskId);
        const tasks = await this.taskRepository.find({
            where: { id: (0, typeorm_1.In)([...taskIds]) }
        });
        return {
            data: tasks,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }
};
FocusService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(focus_entity_1.UserTasks)),
    __param(1, (0, typeorm_2.InjectRepository)(task_entity_1.Task)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository])
], FocusService);
exports.FocusService = FocusService;
//# sourceMappingURL=focus.service.js.map