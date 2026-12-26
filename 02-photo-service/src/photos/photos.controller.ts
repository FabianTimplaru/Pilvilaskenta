import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Body,
    Param,
    Req,
    ParseUUIDPipe,
    UseGuards,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { PhotosService } from './photos.service.js';
import { CreatePhotoDto } from './dtos/create-photo.dto.js';
import { UpdatePhotoDto } from './dtos/update-photo.dto.js';
import type { PublicPhoto } from './types/public-photo.type.js';
import type { AuthenticatedRequest } from '../auth/types/authenticated-request.type.js';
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
    ApiForbiddenResponse
} from '@nestjs/swagger';
import { Photo } from './entities/photo.entity.js';

@ApiTags('Photos')
@ApiBearerAuth()
@Controller('photos')
@UseGuards(JwtAuthGuard)
export class PhotosController {
    constructor(private readonly photosService: PhotosService) { }

    // Create a new post of a photo for an user
    @ApiOperation({
        summary: 'Create a new photo',
        description: 'Creates a new photo associated with the authenticated user and the specified categories. The provided user email address must belong to the authenticated user. Requires JWT authentication.'
    })
    @ApiCreatedResponse({
        description: 'Photo successfully created.',
        type: Photo
    })
    @ApiBadRequestResponse({
        description: 'Invalid request body or validation failure.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiForbiddenResponse({
        description: 'Photos cannot be created on behalf of another user.'
    })
    @ApiNotFoundResponse({
        description: 'The specified user or one or more categories could not be found.'
    })
    @Post()
    async createPhoto(
        @Body() createPhotoDto: CreatePhotoDto,
        @Req() request: AuthenticatedRequest
    ): Promise<PublicPhoto> {
        return await this.photosService.insertPhoto(createPhotoDto, request.user.id);
    }

    // Retrieve the user's photos
    @ApiOperation({
        summary: 'Retrieve all own photos',
        description: 'Retrieves all photos belonging to the authenticated user, including their associated categories. Photos belonging to other users are excluded.'
    })
    @ApiOkResponse({
        description: 'Photos belonging to the authenticated user successfully retrieved.',
        type: [Photo]
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @Get()
    async getPhotos(
        @Req() request: AuthenticatedRequest
    ): Promise<PublicPhoto[]> {
        return await this.photosService.getPhotos(request.user.id);
    }

    //Retrieve the user's photo by ID
    @ApiOperation({
        summary: 'Retrieve an own photo by ID',
        description: 'Retrieves a specific photo and its associated categories using its unique UUID identifier. Only photos belonging to the authenticated user can be retrieved.'
    })
    @ApiOkResponse({
        description: 'Photo successfully retrieved.',
        type: Photo
    })
    @ApiBadRequestResponse({
        description: 'Invalid photo UUID.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiNotFoundResponse({
        description: 'No photo with the provided ID was found belonging to the authenticated user.'
    })
    @ApiParam({
        name: 'id',
        description: 'Unique UUID identifier of the photo.',
        required: true,
        type: 'string',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @Get(':id')
    async getPhotoById(
        @Param('id', ParseUUIDPipe) id: string,
        @Req() request: AuthenticatedRequest
    ): Promise<PublicPhoto> {
        return await this.photosService.getPhotoById(id, request.user.id);
    }

    //Edit the user's photo by it's ID
    @ApiOperation({
        summary: 'Update a photo by ID',
        description: 'Partially updates a photo belonging to the authenticated user, including its associated categories. Only provided fields are modified. Photo ownership cannot be changed.'
    })
    @ApiOkResponse({
        description: 'Photo successfully updated.',
        type: Photo
    })
    @ApiBadRequestResponse({
        description: 'Invalid photo UUID, request body or validation failure.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiNotFoundResponse({
        description: 'No matching photo belonging to the authenticated user was found, or one or more specified categories could not be found.'
    })
    @ApiParam({
        name: 'id',
        description: 'Unique UUID identifier of the photo.',
        required: true,
        type: 'string',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @Patch(':id')
    async updatePhotoById(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updatePhotoDto: UpdatePhotoDto,
        @Req() request: AuthenticatedRequest
    ): Promise<PublicPhoto> {
        return await this.photosService.updatePhotoById(id, request.user.id, updatePhotoDto);
    }

    //Delete the user's photo by it's ID
    @ApiOperation({
        summary: 'Delete a photo by ID',
        description: 'Permanently deletes a photo belonging to the authenticated user using its unique UUID identifier. Photos belonging to other users cannot be deleted.'
    })
    @ApiNoContentResponse({
        description: 'Photo successfully deleted.'
    })
    @ApiBadRequestResponse({
        description: 'Invalid photo UUID.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiNotFoundResponse({
        description: 'No photo with the provided ID was found belonging to the authenticated user.'
    })
    @ApiParam({
        name: 'id',
        description: 'Unique UUID identifier of the photo.',
        required: true,
        type: 'string',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async deletePhotoById(
        @Param('id', ParseUUIDPipe) id: string,
        @Req() request: AuthenticatedRequest
    ): Promise<void> {
        await this.photosService.deletePhotoById(id, request.user.id);
    }
}