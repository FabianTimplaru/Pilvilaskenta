import { Injectable } from '@nestjs/common';
import type { CityModel } from './models/city.model.js';
import { v4 as uuidv4 } from 'uuid';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { City, type CityDocument } from './schema/cities.schema.js';
import { CreateCityDto } from './dtos/create-city.dto.js';

export const testIdForLahti = uuidv4();

@Injectable()
export class CitiesService {
    constructor(@InjectModel(City.name) private cityModel: Model<CityDocument>) { }

    async findAll(): Promise<CityDocument[]> {
        return this.cityModel.find().exec();
    }

    async create(input: CreateCityDto): Promise<CityDocument> {
        const city = new this.cityModel(input);
        return await city.save();
    }
}
