import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service.js';
import { CategoriesResolver } from './categories.resolver.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Category, CategorySchema } from './schema/categories.schema.js';
import { Location, LocationSchema } from '../location/schema/location.schema.js';

@Module({
  imports: [MongooseModule.forFeature([
    { name: Category.name, schema: CategorySchema },
    { name: Location.name, schema: LocationSchema }
  ])],
  providers: [CategoriesService, CategoriesResolver]
})
export class CategoriesModule { }
