import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrmConfig } from './ormconfig.js';
import { UsersModule } from './users/users.module.js';
import { ProfilesModule } from './profiles/profiles.module.js';
import { AuthModule } from './auth/auth.module.js';
import { PhotosModule } from './photos/photos.module.js';
import { CategoriesModule } from './categories/categories.module.js';

@Module({
  imports: [TypeOrmModule.forRoot(OrmConfig), UsersModule, ProfilesModule, AuthModule, PhotosModule, CategoriesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
