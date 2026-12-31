import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Location, type LocationDocument } from './schema/location.schema.js';
import { City } from '../cities/schema/cities.schema.js';
import { Category } from '../categories/schema/categories.schema.js';
import { CreateLocationDto } from './dtos/create-location.dto.js';
import { UpdateLocationDto } from './dtos/update-location.dto.js';
import { validateObjectId } from '../common/utils/validate-object-id.js';
import { validateCoordinates } from '../common/utils/validate-coordinates.js';
import { type Model, Types } from 'mongoose';

@Injectable()
export class LocationService {
    constructor(
        @InjectModel(Location.name) private readonly locationModel: Model<Location>,
        @InjectModel(City.name) private readonly cityModel: Model<City>,
        @InjectModel(Category.name) private readonly categoryModel: Model<Category>
    ) { }

    // Reference validation helpers
    private async validateCityReference(id: string): Promise<Types.ObjectId> {
        validateObjectId(id);
        const cityExists = await this.cityModel.exists({ _id: id }).exec();

        if (!cityExists) {
            throw new NotFoundException('City with this ID cannot be found!');
        }
        return cityExists._id;
    }

    private async validateCategoryReference(id: string): Promise<Types.ObjectId> {
        validateObjectId(id);
        const categoryExists = await this.categoryModel.exists({ _id: id }).exec();

        if (!categoryExists) {
            throw new NotFoundException('Category with this ID cannot be found!');
        }
        return categoryExists._id;
    }

    // Find all locations
    async findAll(): Promise<LocationDocument[]> {
        return await this.locationModel.find().exec();
    }

    // Find location by its ID
    async findById(id: string): Promise<LocationDocument> {
        validateObjectId(id);
        const location = await this.locationModel.findById(id).exec();

        if (!location) {
            throw new NotFoundException('Location not found!');
        }

        return location;
    }

    // Find location by city
    async findByCity(cityId: string): Promise<LocationDocument[]> {
        const validatedId = await this.validateCityReference(cityId);
        return await this.locationModel.find({ cityId: validatedId }).exec();
    }

    // Create new location
    async create(input: CreateLocationDto): Promise<LocationDocument> {
        const validatedCityId = await this.validateCityReference(input.cityId);
        let validatedCategory: Types.ObjectId | undefined = undefined;
        if (input.categoryId != null) {
            validatedCategory = await this.validateCategoryReference(input.categoryId);
        }
        if (input.coords != null) {
            validateCoordinates(input.coords);
        }

        return await this.locationModel.create({
            name: input.name,
            description: input.description,
            streetAddress: input.streetAddress ?? undefined,
            coords: input.coords ?? undefined,
            cityId: validatedCityId,
            categoryId: validatedCategory
        });
    }

    // Update location by its ID
    async updateById(id: string, input: UpdateLocationDto): Promise<LocationDocument> {
        if (Object.values(input).every(value => value === undefined)) {
            throw new BadRequestException('Nothing to update!');
        }
        const location = await this.findById(id);

        if (input.name !== undefined) {
            location.name = input.name;
        }

        if (input.description !== undefined) {
            location.description = input.description;
        }

        if (input.cityId !== undefined) {
            location.cityId = await this.validateCityReference(input.cityId);
        }

        if (input.streetAddress !== undefined) {
            location.streetAddress = input.streetAddress ?? undefined;
        }

        if (input.coords !== undefined) {
            if (input.coords !== null) {
                validateCoordinates(input.coords);
            }
            location.coords = input.coords ?? undefined;
        }

        if (input.categoryId !== undefined) {
            if (input.categoryId === null) {
                location.categoryId = undefined;
            } else {
                location.categoryId = await this.validateCategoryReference(input.categoryId);
            }
        }
        return await location.save();
    }

    // Delete a location by its ID
    async deleteById(id: string): Promise<boolean> {
        validateObjectId(id);

        const result = await this.locationModel.findByIdAndDelete(id).exec();

        if (result === null) {
            throw new NotFoundException('Location with this id cannot be found!');
        }

        return true;
    }
}
