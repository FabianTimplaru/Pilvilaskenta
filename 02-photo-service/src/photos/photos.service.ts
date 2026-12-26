import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Photo } from './entities/photo.entity.js';
import { Repository, In } from 'typeorm';
import { User } from '../users/entities/user.entity.js';
import { Category } from '../categories/entities/category.entity.js';
import { CreatePhotoDto } from './dtos/create-photo.dto.js';
import type { PublicPhoto } from './types/public-photo.type.js';
import { sanitizePhoto } from './utils/sanitize-photos.js';
import { UpdatePhotoDto } from './dtos/update-photo.dto.js';

@Injectable()
export class PhotosService {
    constructor(
        @InjectRepository(Photo) private readonly photosRepository: Repository<Photo>,
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
        @InjectRepository(Category) private readonly categoriesRepository: Repository<Category>
    ) { }

    //Helper method to resolve a user by their email and ensure the user exists
    private async resolveUserByEmail(email: string): Promise<User> {
        const retrievedUser = await this.usersRepository.findOne({ where: { email: email } });

        if (!retrievedUser) {
            throw new NotFoundException('User not found!');
        }

        return retrievedUser;
    }

    //Helper method to resolve categories by their names and ensure all specified categories exist
    private async resolveCategoriesByNames(names: string[]): Promise<Category[]> {
        if (names.length === 0) {
            return [];
        }

        const retrievedCategories = await this.categoriesRepository.find({ where: { name: In(names) } });
        const foundCategories = retrievedCategories.filter(category => names.includes(category.name));

        if (foundCategories.length !== names.length) {
            const foundCategoryNames = foundCategories.map(category => category.name);
            const missingCategoryNames = names.filter(name => !foundCategoryNames.includes(name));
            throw new NotFoundException(`Categories not found: ${missingCategoryNames.join(', ')}`);
        }
        return foundCategories;
    };

    //Method to insert a new photo into the database, associating it with a user and categories
    async insertPhoto(createPhotoDto: CreatePhotoDto, userId: string): Promise<PublicPhoto> {
        const user = await this.resolveUserByEmail(createPhotoDto.userEmail);

        if (user.id !== userId) {
            throw new ForbiddenException('User not authorised!');
        }

        const categories = await this.resolveCategoriesByNames(createPhotoDto.categories);

        const photo = new Photo();
        photo.name = createPhotoDto.name;
        photo.location = createPhotoDto.location;
        photo.description = createPhotoDto.description;
        photo.url = createPhotoDto.url;
        photo.user = user;
        photo.categories = categories;

        const savedPhoto = await this.photosRepository.save(photo);
        return sanitizePhoto(savedPhoto);
    }

    //Method to get all the photos for an user
    async getPhotos(userId: string): Promise<PublicPhoto[]> {
        const retrievedPhotos = await this.photosRepository.find({
            where: {
                user: {
                    id: userId
                }
            },
            relations: {
                user: true,
                categories: true
            }
        });

        return retrievedPhotos.map(sanitizePhoto);
    }

    //Method to retrieve a photo of an user by it's id
    async getPhotoById(id: string, userId: string): Promise<PublicPhoto> {
        const retrievedPhoto = await this.photosRepository.findOne({
            where: {
                id,
                user: { id: userId }
            },
            relations: {
                user: true,
                categories: true
            }
        });

        if (!retrievedPhoto) {
            throw new NotFoundException('Photo not found!');
        }

        return sanitizePhoto(retrievedPhoto);
    }

    //Method to patch an user's photo by it's id
    async updatePhotoById(
        id: string,
        userId: string,
        updatePhotoDto: UpdatePhotoDto
    ): Promise<PublicPhoto> {
        const retrievedPhoto = await this.photosRepository.findOne({
            where: {
                id,
                user: { id: userId }
            },
            relations: {
                user: true,
                categories: true
            }
        });

        if (!retrievedPhoto) {
            throw new NotFoundException('Photo not found!');
        }

        if (updatePhotoDto.name !== undefined) {
            retrievedPhoto.name = updatePhotoDto.name;
        }

        if (updatePhotoDto.location !== undefined) {
            retrievedPhoto.location = updatePhotoDto.location;
        }

        if (updatePhotoDto.description !== undefined) {
            retrievedPhoto.description = updatePhotoDto.description;
        }

        if (updatePhotoDto.url !== undefined) {
            retrievedPhoto.url = updatePhotoDto.url;
        }

        if (updatePhotoDto.categories !== undefined) {
            retrievedPhoto.categories = await this.resolveCategoriesByNames(
                updatePhotoDto.categories
            );
        }

        const savedPhoto = await this.photosRepository.save(retrievedPhoto);
        return sanitizePhoto(savedPhoto);
    }

    // Method to delete a user's photo by its ID
    async deletePhotoById(id: string, userId: string): Promise<void> {
        const result = await this.photosRepository.delete({
            id,
            user: { id: userId }
        });

        if (result.affected === 0) {
            throw new NotFoundException('Photo not found!');
        }
    }
}