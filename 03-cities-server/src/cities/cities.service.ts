import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { City, type CityDocument } from './schema/cities.schema.js';
import { CreateCityDto } from './dtos/create-city.dto.js';
import { validateObjectId } from '../common/utils/validate-object-id.js';
import { UpdateCityDto } from './dtos/update-city.dto.js';

export const testIdForLahti = uuidv4();

@Injectable()
export class CitiesService {
    constructor(@InjectModel(City.name) private cityModel: Model<City>) { }

    // Find all cities
    async findAll(): Promise<CityDocument[]> {
        return this.cityModel.find().exec();
    }

    // Create a new city
    async create(input: CreateCityDto): Promise<CityDocument> {
        const city = new this.cityModel(input);
        return await city.save();
    }

    // Find a city by it's ID
    async findById(id: string): Promise<CityDocument> {
        validateObjectId(id);
        const city = await this.cityModel.findById(id).exec();

        if (!city) {
            throw new NotFoundException('City not found!');
        }
        return city;
    }

    //Find cities by country code
    async findByCountry(countryCode: string): Promise<CityDocument[]> {
        const normalizedCountryCode = countryCode.trim().toUpperCase();
        if (!/^[A-Z]{2}$/.test(normalizedCountryCode)) {
            throw new BadRequestException('Not a valid country code!');
        }

        return this.cityModel.find({ country_code: normalizedCountryCode }).exec();
    }

    //Update a city by using its ID
    async updateById(id: string, input: UpdateCityDto): Promise<CityDocument> {
        if (input.name === undefined && input.country_code === undefined) {
            throw new BadRequestException('Nothing to update!');
        }

        const city = await this.findById(id);

        if (input.name !== undefined) {
            city.name = input.name;
        }

        if (input.country_code !== undefined) {
            city.country_code = input.country_code;
        }

        return await city.save();
    }

    //Delete a city by using its ID
    async deleteById(id: string): Promise<boolean> {
        validateObjectId(id);

        const result = await this.cityModel.findByIdAndDelete(id).exec();

        if (result === null) {
            throw new NotFoundException('City with this id cannot found!');
        }

        return true;
    }
}
