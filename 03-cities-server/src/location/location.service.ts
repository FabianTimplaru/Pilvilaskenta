import { Injectable } from '@nestjs/common';
import { LocationModel } from './models/location.model.js';
import { v4 as uuidv4 } from 'uuid';
import { testIdForLahti } from '../cities/cities.service.js';
import { testIdForCategory } from '../categories/categories.service.js';

@Injectable()
export class LocationService {
    constructor() { }

    async findAll(): Promise<LocationModel[]> {
        const location: LocationModel = {
            id: uuidv4(),
            name: 'Urheilukeskus',
            description: 'K90 suurmäki',
            streetAddress: 'Suurmäenkatu 5',
            cityId: testIdForLahti,
            categoryId: testIdForCategory
        };
        return [location];
    }
}
