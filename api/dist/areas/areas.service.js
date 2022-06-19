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
exports.AreaService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const area_schema_1 = require("./schemas/area.schema");
let AreaService = class AreaService {
    constructor(areaModel) {
        this.areaModel = areaModel;
    }
    async create(createAreaDto) {
        let n = (Math.random() * 0xfffff * 1000000).toString(16);
        const randomColor = '#' + n.slice(0, 6);
        const createArea = new this.areaModel(createAreaDto);
        createArea.color = randomColor;
        return createArea.save();
    }
    async findAll(page, perPage, areaName) {
        let findParams = {};
        if (areaName)
            findParams['name'] = { $regex: areaName, $options: 'i' };
        const query = this.areaModel.find(findParams);
        const results = await query
            .clone()
            .skip((page - 1) * perPage)
            .limit(perPage);
        return results;
    }
    async checkPointWithinArea(location) {
        const loc = {
            polygon: {
                $geoIntersects: {
                    $geometry: {
                        type: location.type,
                        coordinates: location.coordinates,
                    },
                },
            },
        };
        const a = await this.areaModel.findOne(loc);
        if (a != null) {
            return a.price;
        }
        return 0;
    }
    async findOne(id) {
        const area = this.areaModel.findById(id);
        if (!area) {
            throw new common_1.NotFoundException("The Area doesn't exist's. Pleasy, choose a valid area");
        }
        return area;
    }
    async update(id, updateAreaDto) {
        const area = await this.areaModel
            .findById(id, (err, result) => {
            if (err) {
                throw new common_1.InternalServerErrorException();
            }
            return this.areaModel.findByIdAndUpdate({ _id: id }, updateAreaDto, {
                new: true,
            });
        })
            .clone()
            .catch(function (err) {
            throw new common_1.InternalServerErrorException(err);
        });
        return this.areaModel.findByIdAndUpdate({ _id: id }, updateAreaDto, {
            new: true,
        });
    }
    async remove(id) {
        return this.areaModel.findByIdAndDelete({ _id: id });
    }
};
AreaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(area_schema_1.Area.name)),
    __metadata("design:paramtypes", [mongoose_1.Model])
], AreaService);
exports.AreaService = AreaService;
//# sourceMappingURL=areas.service.js.map