import { Mutation, Query, Resolver, Args, ID } from '@nestjs/graphql';
import { CategoriesService } from './categories.service.js';
import { CategoryModel } from './models/category.model.js';
import { mapCategoryModel } from './mappers/category.mapper.js';
import { CreateCategoryDto } from './dtos/create-category.dto.js';
import { UpdateCategoryDto } from './dtos/update-category.dto.js';

@Resolver()
export class CategoriesResolver {
    constructor(private readonly categoriesService: CategoriesService) { }

    // Get all categories
    @Query(() => [CategoryModel])
    async getAllCategories(): Promise<CategoryModel[]> {
        const categoryDocuments = await this.categoriesService.findAll();

        return categoryDocuments.map(mapCategoryModel);
    }

    // Create new category
    @Mutation(() => CategoryModel)
    async createCategory(@Args('input') input: CreateCategoryDto): Promise<CategoryModel> {
        const category = await this.categoriesService.create(input);
        return mapCategoryModel(category);
    }

    // Get category by its ID
    @Query(() => CategoryModel)
    async getCategoryById(@Args('id', { type: () => ID }) id: string): Promise<CategoryModel> {
        const category = await this.categoriesService.findById(id);
        return mapCategoryModel(category);
    }

    // Update category by its ID
    @Mutation(() => CategoryModel)
    async updateCategory(@Args('id', { type: () => ID }) id: string, @Args('input') input: UpdateCategoryDto): Promise<CategoryModel> {
        const updatedCategory = await this.categoriesService.updateById(id, input);
        return mapCategoryModel(updatedCategory);
    }

    // Delete category by its ID
    @Mutation(() => Boolean)
    async deleteCategory(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
        return await this.categoriesService.deleteById(id);
    }
}
