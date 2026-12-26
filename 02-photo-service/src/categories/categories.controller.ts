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
import {
    ApiTags,
    ApiOperation,
    ApiBearerAuth,
    ApiParam,
    ApiCreatedResponse,
    ApiOkResponse,
    ApiNoContentResponse,
    ApiBadRequestResponse,
    ApiUnauthorizedResponse,
    ApiNotFoundResponse,
    ApiConflictResponse,
} from '@nestjs/swagger';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
    constructor(private readonly categoriesService: CategoriesService) { };

    // This endpoint is used to create a new category
    @ApiOperation({
        summary: 'Create a new category',
        description: 'Creates a new photo category with a description and a unique name. Requires JWT authentication.'
    })
    @ApiBearerAuth()
    @ApiCreatedResponse({
        description: 'Category successfully created.',
        type: Category
    })
    @ApiBadRequestResponse({
        description: 'Invalid request body or validation failure.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiConflictResponse({
        description: 'A category with the provided name already exists.'
    })
    @Post()
    @UseGuards(JwtAuthGuard)
    async createCategory(@Body() createCategoryDto: CreateCategoryDto): Promise<Category> {
        return await this.categoriesService.insertCategory(createCategoryDto);
    };

    // This endpoint is used to get all categories
    @ApiOperation({
        summary: 'Retrieve all categories',
        description: 'Retrieves all available photo categories.'
    })
    @ApiOkResponse({
        description: 'Categories successfully retrieved.',
        type: [Category]
    })
    @Get()
    async getCategories(): Promise<Category[]> {
        return await this.categoriesService.getCategories();
    }

    //This endpoint is used to find one category by it's id
    @ApiOperation({
        summary: 'Retrieve a category by ID',
        description: 'Retrieves a specific photo category using its unique UUID identifier.'
    })
    @ApiOkResponse({
        description: 'Category successfully retrieved.',
        type: Category
    })
    @ApiBadRequestResponse({
        description: 'Invalid category UUID.'
    })
    @ApiNotFoundResponse({
        description: 'No category found with the provided ID.'
    })
    @ApiParam({
        name: 'id',
        description: 'Unique UUID identifier of the category.',
        required: true,
        type: 'string',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @Get(':id')
    async getCategoryById(@Param('id', ParseUUIDPipe) id: string): Promise<Category> {
        return await this.categoriesService.getCategoryById(id);
    }

    //This endpoint is used to update a category
    @ApiOperation({
        summary: 'Update a category by ID',
        description: 'Partially updates an existing photo category. Only provided fields are modified. The category name must remain unique. Requires JWT authentication.'
    })
    @ApiBearerAuth()
    @ApiOkResponse({
        description: 'Category successfully updated.',
        type: Category
    })
    @ApiBadRequestResponse({
        description: 'Invalid category UUID, request body or validation failure.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiNotFoundResponse({
        description: 'No category found with the provided ID.'
    })
    @ApiConflictResponse({
        description: 'A category with the provided name already exists.'
    })
    @ApiParam({
        name: 'id',
        description: 'Unique UUID identifier of the category.',
        required: true,
        type: 'string',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    async updateCategory(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateCategoryDto: UpdateCategoryDto
    ): Promise<Category> {
        return await this.categoriesService.updateCategoryById(id, updateCategoryDto);
    }

    //This endpoint is used to delete a category
    @ApiOperation({
        summary: 'Delete a category by ID',
        description: 'Permanently deletes an existing photo category using its unique UUID identifier. Requires JWT authentication.'
    })
    @ApiBearerAuth()
    @ApiNoContentResponse({
        description: 'Category successfully deleted.'
    })
    @ApiBadRequestResponse({
        description: 'Invalid category UUID.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiNotFoundResponse({
        description: 'No category found with the provided ID.'
    })
    @ApiParam({
        name: 'id',
        description: 'Unique UUID identifier of the category.',
        required: true,
        type: 'string',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteCategory(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
        await this.categoriesService.deleteCategoryById(id);
    }
}
