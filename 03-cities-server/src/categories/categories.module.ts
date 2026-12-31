import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service.js';
import { CategoriesResolver } from './categories.resolver.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Category, CategorySchema } from './schema/categories.schema.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: Category.name, schema: CategorySchema }])],
  providers: [CategoriesService, CategoriesResolver]
})
export class CategoriesModule { }
