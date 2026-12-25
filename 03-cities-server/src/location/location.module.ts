import { Module } from '@nestjs/common';
import { LocationService } from './location.service.js';
import { LocationResolver } from './location.resolver.js';

@Module({
  providers: [LocationService, LocationResolver]
})
export class LocationModule {}
