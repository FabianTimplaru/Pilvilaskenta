import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { Category } from './entities/category.entity.js';
import { CreateCategoryDto } from './dtos/create-category.dto.js';
import { UpdateCategoryDto } from './dtos/update-category.dto.js';

@Injectable()
export class CategoriesService {
    constructor(@InjectRepository(Category) private readonly categoriesRepository: Repository<Category>) { }

    // Insert a new category into the database
    // This method is used by the CategoriesController to create a new category
    async insertCategory(createCategoryDto: CreateCategoryDto): Promise<Category> {
        const exists = await this.categoriesRepository.findOne({ where: { name: createCategoryDto.name } });
        if (exists) {
            throw new ConflictException('Category name already exists!');
        }

        const category = this.categoriesRepository.create({ name: createCategoryDto.name, description: createCategoryDto.description });

        try {
            const savedCategory = await this.categoriesRepository.save(category);
            return savedCategory;
        } catch (error) {
            if (error instanceof QueryFailedError && error.driverError.code === 'ER_DUP_ENTRY') {
                throw new ConflictException('Category name already exists!');
            }
            throw error;
        }
    }

    // Get all categories from the database
    async getCategories(): Promise<Category[]> {
        return await this.categoriesRepository.find();
    }

    // Get a category by its ID from the database
    async getCategoryById(id: string): Promise<Category> {
        const retrievedCategory = await this.categoriesRepository.findOne({
            where: { id }
        });

        if (!retrievedCategory) {
            throw new NotFoundException('Category not found!');
        }

        return retrievedCategory;
    }

    // Update a category by its ID with the provided data
    async updateCategoryById(id: string, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
        const retrievedCategory = await this.getCategoryById(id);

        if (updateCategoryDto.name !== retrievedCategory.name && updateCategoryDto.name !== undefined) {
            const exists = await this.categoriesRepository.findOne({ where: { name: updateCategoryDto.name } });
            if (exists) {
                throw new ConflictException('Category name already exists!');
            }
            retrievedCategory.name = updateCategoryDto.name;
        }

        if (updateCategoryDto.description !== retrievedCategory.description && updateCategoryDto.description !== undefined) {
            retrievedCategory.description = updateCategoryDto.description;
        }

        try {
            const updatedCategory = await this.categoriesRepository.save(retrievedCategory);
            return updatedCategory;
        } catch (error) {
            if (error instanceof QueryFailedError && error.driverError.code === 'ER_DUP_ENTRY') {
                throw new ConflictException('Category name already exists!');
            }
            throw error;
        }
    }

    // Delete category by id
    // There was a deliberate design choice to delete a category regardless of having any photos assigned to it or not
    // Any photos assigned to this category will either be unsassigned or keep the other assigned categories
    async deleteCategoryById(id: string): Promise<void> {
        await this.getCategoryById(id);
        await this.categoriesRepository.delete(id);
    }
}
