import { CityDocument } from "../schema/cities.schema.js";
import { CityModel } from "../models/city.model.js";

export function mapCityModel(city: CityDocument): CityModel {
    return {
        id: city._id.toString(),
        name: city.name,
        country_code: city.country_code
    };
}