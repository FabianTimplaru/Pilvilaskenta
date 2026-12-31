import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Category, type CategoryDocument } from './schema/categories.schema.js';
import { CreateCategoryDto } from './dtos/create-category.dto.js';
import { validateObjectId } from '../common/utils/validate-object-id.js';
import { UpdateCategoryDto } from './dtos/update-category.dto.js';


export const testIdForCategory = uuidv4();

@Injectable()
export class CategoriesService {
    constructor(@InjectModel(Category.name) private readonly categoryModel: Model<Category>) { }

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

        const result = await this.categoryModel.findByIdAndDelete(id).exec();

        if (result === null) {
            throw new NotFoundException('Category with this id cannot be found!');
        }

        return true;
    }
}
