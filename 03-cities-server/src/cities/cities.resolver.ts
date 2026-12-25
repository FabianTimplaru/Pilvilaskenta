import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { CityModel } from './models/city.model.js';
import { CitiesService } from './cities.service.js';
import { CreateCityDto } from './dtos/create-city.dto.js';

@Resolver()
export class CitiesResolver {
    constructor(private readonly citiesService: CitiesService) { }

    @Query(() => [CityModel])
    async getAllCities(): Promise<CityModel[]> {
        const cityDocuments = await this.citiesService.findAll();
        console.log(`resolver getAllCities ${JSON.stringify(cityDocuments)}`);

        return cityDocuments.map((c) => ({ ...c.toObject(), id: c._id.toString() }));
    }

    @Mutation(() => CityModel)
    async createCity(@Args('input') input: CreateCityDto): Promise<CityModel> {
        const city = await this.citiesService.create(input);
        return { ...city.toObject(), id: city._id.toString() };
    }
}
