
import { Mutation, Query, Resolver, Args, ID } from '@nestjs/graphql';
import { LocationService } from './location.service.js';
import { LocationModel } from './models/location.model.js';
import { mapLocationModel } from './mapper/location.mapper.js';
import { CreateLocationDto } from './dtos/create-location.dto.js';
import { UpdateLocationDto } from './dtos/update-location.dto.js';

@Resolver()
export class LocationResolver {
    constructor(private readonly locationService: LocationService) { }

    // Get all locations
    @Query(() => [LocationModel])
    async getAllLocations(): Promise<LocationModel[]> {
        const locations = await this.locationService.findAll();
        return locations.map(mapLocationModel);
    }

    // Get location by its ID
    @Query(() => LocationModel)
    async getLocationById(
        @Args('id', { type: () => ID }) id: string
    ): Promise<LocationModel> {
        const location = await this.locationService.findById(id);
        return mapLocationModel(location);
    }

    // Get all locations by city
    @Query(() => [LocationModel])
    async getLocationsByCity(
        @Args('cityId', { type: () => ID }) cityId: string
    ): Promise<LocationModel[]> {
        const locations = await this.locationService.findByCity(cityId);
        return locations.map(mapLocationModel);
    }

    // Create new location
    @Mutation(() => LocationModel)
    async createLocation(
        @Args('input') input: CreateLocationDto
    ): Promise<LocationModel> {
        const location = await this.locationService.create(input);
        return mapLocationModel(location);
    }

    // Update location by its ID
    @Mutation(() => LocationModel)
    async updateLocation(
        @Args('id', { type: () => ID }) id: string,
        @Args('input') input: UpdateLocationDto
    ): Promise<LocationModel> {
        const location = await this.locationService.updateById(id, input);
        return mapLocationModel(location);
    }

    // Delete location by its ID
    @Mutation(() => Boolean)
    async deleteLocation(
        @Args('id', { type: () => ID }) id: string
    ): Promise<boolean> {
        return await this.locationService.deleteById(id);
    }
}
