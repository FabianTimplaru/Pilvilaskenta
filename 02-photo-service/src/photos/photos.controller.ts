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

@Controller('photos')
@UseGuards(JwtAuthGuard)
export class PhotosController {
    constructor(private readonly photosService: PhotosService) { }

    // Create a new post of a photo for an user
    @Post()
    async createPhoto(
        @Body() createPhotoDto: CreatePhotoDto,
        @Req() request: AuthenticatedRequest
    ): Promise<PublicPhoto> {
        return await this.photosService.insertPhoto(createPhotoDto, request.user.id);
    }

    // Retrieve all photos of one user
    @Get()
    async getPhotos(
        @Req() request: AuthenticatedRequest
    ): Promise<PublicPhoto[]> {
        return await this.photosService.getPhotos(request.user.id);
    }

    //Retrieve an users photo by it's ID
    @Get(':id')
    async getPhotoById(
        @Param('id', ParseUUIDPipe) id: string,
        @Req() request: AuthenticatedRequest
    ): Promise<PublicPhoto> {
        return await this.photosService.getPhotoById(id, request.user.id);
    }

    //Edit an user's photo by it's ID
    @Patch(':id')
    async updatePhotoById(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updatePhotoDto: UpdatePhotoDto,
        @Req() request: AuthenticatedRequest
    ): Promise<PublicPhoto> {
        return await this.photosService.updatePhotoById(id, request.user.id, updatePhotoDto);
    }

    //Delete an user's photo by it's ID
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async deletePhotoById(
        @Param('id', ParseUUIDPipe) id: string,
        @Req() request: AuthenticatedRequest
    ): Promise<void> {
        await this.photosService.deletePhotoById(id, request.user.id);
    }
}