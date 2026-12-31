import { Module } from '@nestjs/common';
import { LocationService } from './location.service.js';
import { LocationResolver } from './location.resolver.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Location, LocationSchema } from './schema/location.schema.js';
import { City, CitySchema } from '../cities/schema/cities.schema.js';
import { Category, CategorySchema } from '../categories/schema/categories.schema.js';

@Module({
  imports: [MongooseModule.forFeature([
    { name: Location.name, schema: LocationSchema },
    { name: City.name, schema: CitySchema },
    { name: Category.name, schema: CategorySchema }
  ])],
  providers: [LocationService, LocationResolver]
})
export class LocationModule { }
