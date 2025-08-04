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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../entities/user.entity");
const typeorm_2 = require("@nestjs/typeorm");
const crypto_service_1 = require("./crypto.service");
let UserService = class UserService {
    constructor(userRepository, cryptoService) {
        this.userRepository = userRepository;
        this.cryptoService = cryptoService;
    }
    async create(createUserDto) {
        createUserDto.password = await this.cryptoService.createPassword(createUserDto.password);
        try {
            await this.userRepository.save(Object.assign({}, createUserDto));
            return true;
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
    findAll() {
        return this.userRepository.find();
    }
    async findOne(id) {
        return await this.userRepository.findOneBy({ id });
    }
    async update(id, updateUserDto) {
        let model = await this.userRepository.findOneBy({ id });
        model.email = updateUserDto.email;
        return await this.userRepository.update(id, model);
    }
    async remove(id) {
        let model = await this.userRepository.findOneBy({ id });
        return await this.userRepository.update(id, model);
    }
    async findUserByName(username) {
        return await this.userRepository.findOneBy({ username });
    }
};
UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        crypto_service_1.CryptoService])
], UserService);
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map