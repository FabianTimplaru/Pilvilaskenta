import { Module } from '@nestjs/common';
import { PhotosService } from './photos.service.js';
import { PhotosController } from './photos.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Photo } from './entities/photo.entity.js';
import { User } from '../users/entities/user.entity.js';
import { Category } from '../categories/entities/category.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Photo, User, Category])],
  providers: [PhotosService],
  controllers: [PhotosController]
})
export class PhotosModule { }
