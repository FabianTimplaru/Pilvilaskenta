import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { CityModel } from './models/city.model.js';
import { CitiesService } from './cities.service.js';
import { CreateCityDto } from './dtos/create-city.dto.js';
import { mapCityModel } from './mappers/city.mapper.js';
import { UpdateCityDto } from './dtos/update-city.dto.js';

@Resolver()
export class CitiesResolver {
    constructor(private readonly citiesService: CitiesService) { }

    // Get all cities
    @Query(() => [CityModel])
    async getAllCities(): Promise<CityModel[]> {
        const cityDocuments = await this.citiesService.findAll();

        return cityDocuments.map(mapCityModel);
    }

    // Create a new city
    @Mutation(() => CityModel)
    async createCity(@Args('input') input: CreateCityDto): Promise<CityModel> {
        const city = await this.citiesService.create(input);
        return mapCityModel(city);
    }

    // Get a city by ID
    @Query(() => CityModel)
    async getCityById(@Args('id', { type: () => ID }) id: string): Promise<CityModel> {
        const city = await this.citiesService.findById(id);
        return mapCityModel(city);
    };

    // Get cities by country code
    @Query(() => [CityModel])
    async getCitiesByCountry(@Args('country_code') countryCode: string): Promise<CityModel[]> {
        const cities = await this.citiesService.findByCountry(countryCode);
        return cities.map(mapCityModel);
    }

    // Update city info
    @Mutation(() => CityModel)
    async updateCity(@Args('id', { type: () => ID }) id: string, @Args('input') input: UpdateCityDto): Promise<CityModel> {
        const updatedCity = await this.citiesService.updateById(id, input);
        return mapCityModel(updatedCity);
    }

    //Remove a city by it's ID
    @Mutation(() => Boolean)
    async deleteCity(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
        return await this.citiesService.deleteById(id);
    }
}
