import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Body,
    Param,
    ParseUUIDPipe,
    UseGuards,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { CategoriesService } from './categories.service.js';
import { CreateCategoryDto } from './dtos/create-category.dto.js';
import { UpdateCategoryDto } from './dtos/update-category.dto.js';
import { Category } from './entities/category.entity.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('categories')
export class CategoriesController {
    constructor(private readonly categoriesService: CategoriesService) { };

    // This endpoint is used to create a new category
    @Post()
    @UseGuards(JwtAuthGuard)
    async createCategory(@Body() createCategoryDto: CreateCategoryDto): Promise<Category> {
        return await this.categoriesService.insertCategory(createCategoryDto);
    };

    // This endpoint is used to get all categories
    @Get()
    async getCategories(): Promise<Category[]> {
        return await this.categoriesService.getCategories();
    }

    //This endpoint is used to find one category by it's id
    @Get(':id')
    async getCategoryById(@Param('id', ParseUUIDPipe) id: string): Promise<Category> {
        return await this.categoriesService.getCategoryById(id);
    }

    //This endpoint is used to update a category
    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    async updateCategory(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateCategoryDto: UpdateCategoryDto
    ): Promise<Category> {
        return await this.categoriesService.updateCategoryById(id, updateCategoryDto);
    }

    //This endpoint is used to delete a category
    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteCategory(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
        await this.categoriesService.deleteCategoryById(id);
    }
}
