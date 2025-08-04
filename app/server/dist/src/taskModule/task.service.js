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
exports.TaskService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const task_entity_1 = require("../../entities/task.entity");
const task_dto_1 = require("./dto/task.dto");
const event_emitter_1 = require("@nestjs/event-emitter");
let TaskService = class TaskService {
    constructor(taskRepository, eventEmitter) {
        this.taskRepository = taskRepository;
        this.eventEmitter = eventEmitter;
    }
    async validatePaginationParams(page, limit) {
        const validPage = Math.max(1, Math.floor(Number(page) || 1));
        const validLimit = Math.max(1, Math.min(100, Math.floor(Number(limit) || 10)));
        return { page: validPage, limit: validLimit };
    }
    async deleteById(id) {
        const result = await this.taskRepository.delete(id);
        return {
            code: 200,
            message: (result === null || result === void 0 ? void 0 : result.affected) && (result === null || result === void 0 ? void 0 : result.affected) > 0 ? "删除成功" : "未找到该记录",
        };
    }
    async findById(id) {
        const result = await this.taskRepository.findOneById(id);
        return {
            code: 200,
            message: "查询成功",
            data: result
        };
    }
    async findAll(query, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        let whereOptions = {};
        delete (query.page);
        delete (query.size);
        if (query === null || query === void 0 ? void 0 : query.startTime) {
            whereOptions['createdTime'] = (0, typeorm_1.MoreThanOrEqual)(query === null || query === void 0 ? void 0 : query.startTime);
            (query === null || query === void 0 ? true : delete query.startTime);
        }
        if (query === null || query === void 0 ? void 0 : query.endTime) {
            whereOptions['createdTime'] = (0, typeorm_1.LessThanOrEqual)(query === null || query === void 0 ? void 0 : query.endTime);
            (query === null || query === void 0 ? true : delete query.endTime);
        }
        if (query === null || query === void 0 ? void 0 : query.userId) {
            whereOptions['creatorId'] = query === null || query === void 0 ? void 0 : query.userId;
            (query === null || query === void 0 ? true : delete query.userId);
        }
        let order = 'id';
        if (query === null || query === void 0 ? void 0 : query.order) {
            order = query === null || query === void 0 ? void 0 : query.order;
            (query === null || query === void 0 ? true : delete query.order);
        }
        whereOptions = Object.assign(Object.assign(Object.assign({}, query), whereOptions), { "parentId": 0 });
        const [tasks, total] = await this.taskRepository.findAndCount({
            where: Object.assign({}, whereOptions),
            skip,
            take: limit,
            order: {
                [order]: "DESC"
            }
        });
        return {
            code: 200,
            message: "查询成功",
            data: tasks,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }
    async findSelfAll(userId, parentId = 0, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [tasks, total] = await this.taskRepository.findAndCount({
            skip,
            take: limit,
            where: {
                parentId,
                creatorId: userId
            },
            order: {
                id: "DESC"
            }
        });
        return {
            code: 200,
            message: "查询成功",
            data: tasks,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }
    async create(taskDto, userId = 0) {
        taskDto.status = Number(task_dto_1.taskStatus[taskDto.status]);
        taskDto.creatorId = userId;
        taskDto.priority = Number(task_dto_1.PriorityMap[taskDto.priority]);
        try {
            const taskResult = await this.taskRepository.save(Object.assign({ 'dueTime': new Date(taskDto.deadline) }, taskDto));
            if (taskResult) {
                this.eventEmitter.emit('eventChangeParentStatus', { pid: taskDto.parentId });
                return {
                    code: 200,
                    message: "添加成功",
                };
            }
        }
        catch (error) {
            throw new common_1.HttpException({
                status: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
                error: 'This is a service error message',
            }, common_1.HttpStatus.INTERNAL_SERVER_ERROR, {
                cause: error
            });
        }
    }
};
TaskService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(task_entity_1.Task)),
    __param(1, (0, common_1.Inject)(event_emitter_1.EventEmitter2)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        event_emitter_1.EventEmitter2])
], TaskService);
exports.TaskService = TaskService;
//# sourceMappingURL=task.service.js.map