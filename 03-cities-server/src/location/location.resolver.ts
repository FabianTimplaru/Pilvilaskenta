import { Query, Resolver } from '@nestjs/graphql';
import { LocationService } from './location.service.js';
import { LocationModel } from './models/location.model.js';

@Resolver()
export class LocationResolver {
    constructor(private readonly locationsService: LocationService) { }
    @Query(() => [LocationModel])
    async getAllLocations(): Promise<LocationModel[]> {
        return await this.locationsService.findAll();
    };
}
