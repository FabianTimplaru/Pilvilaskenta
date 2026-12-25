import { Injectable } from '@nestjs/common';
import type { CategoryModel } from './models/category.model.js';
import { v4 as uuidv4 } from 'uuid';

export const testIdForCategory = uuidv4();

@Injectable()
export class CategoriesService {
    constructor() { }

    async findAll(): Promise<CategoryModel[]> {
        const category: CategoryModel = {
            id: testIdForCategory,
            name: "Näköalapaikka",
            description: "Kiinnostava näkymä tai paikka"
        };
        return [category];
    }
}
