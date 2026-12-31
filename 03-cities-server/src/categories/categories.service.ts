import { Injectable, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Category, type CategoryDocument } from './schema/categories.schema.js';
import { CreateCategoryDto } from './dtos/create-category.dto.js';
import { validateObjectId } from '../common/utils/validate-object-id.js';
import { UpdateCategoryDto } from './dtos/update-category.dto.js';
import { Location } from '../location/schema/location.schema.js';

@Injectable()
export class CategoriesService {
    constructor(
        @InjectModel(Category.name) private readonly categoryModel: Model<Category>,
        @InjectModel(Location.name) private readonly locationModel: Model<Location>
    ) { }

    // Find all categories
    async findAll(): Promise<CategoryDocument[]> {
        return this.categoryModel.find().exec();
    }

    //Create new category
    async create(input: CreateCategoryDto): Promise<CategoryDocument> {
        const category = new this.categoryModel(input);
        return await category.save();
    }

    // Find a category by its ID
    async findById(id: string): Promise<CategoryDocument> {
        validateObjectId(id);
        const category = await this.categoryModel.findById(id).exec();

        if (!category) {
            throw new NotFoundException('Category not found!');
        }
        return category;
    }

    // Update a category by its ID
    async updateById(id: string, input: UpdateCategoryDto): Promise<CategoryDocument> {
        if (input.name === undefined && input.description === undefined) {
            throw new BadRequestException('Nothing to update!');
        }

        const category = await this.findById(id);

        if (input.name !== undefined) {
            category.name = input.name;
        }

        if (input.description !== undefined) {
            category.description = input.description;
        }

        return await category.save();
    }

    // Delete a category by its ID
    async deleteById(id: string): Promise<boolean> {
        validateObjectId(id);

        const referenced = await this.locationModel
            .exists({ categoryId: id }).exec();

        if (referenced) {
            throw new ConflictException(
                'Cannot delete a category that has locations!'
            );
        }

        const result = await this.categoryModel
            .findByIdAndDelete(id).exec();

        if (!result) {
            throw new NotFoundException('Category not found!');
        }

        return true;
    }
}
