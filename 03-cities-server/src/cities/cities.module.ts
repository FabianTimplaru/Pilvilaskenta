import { Module } from '@nestjs/common';
import { CitiesService } from './cities.service.js';
import { CitiesResolver } from './cities.resolver.js';
import { MongooseModule } from '@nestjs/mongoose';
import { City, CitySchema } from './schema/cities.schema.js';
import { Location, LocationSchema } from '../location/schema/location.schema.js';

@Module({
  imports: [MongooseModule.forFeature([
    { name: City.name, schema: CitySchema },
    { name: Location.name, schema: LocationSchema }
  ])],
  providers: [CitiesService, CitiesResolver]
})
export class CitiesModule { }
