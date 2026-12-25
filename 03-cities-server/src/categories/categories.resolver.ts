import { Query, Resolver } from '@nestjs/graphql';
import { CategoriesService } from './categories.service.js';
import { CategoryModel } from './models/category.model.js';

@Resolver()
export class CategoriesResolver {
    constructor(private readonly categoriesService: CategoriesService) { }

    @Query(() => [CategoryModel])
    async getAllCategories(): Promise<CategoryModel[]> {
        return await this.categoriesService.findAll();
    }
}
