import { LocationDocument } from "../schema/location.schema.js";
import { LocationModel } from "../models/location.model.js";

export function mapLocationModel(location: LocationDocument): LocationModel {
    return {
        id: location._id.toString(),
        name: location.name,
        description: location.description,
        streetAddress: location.streetAddress,
        coords: location.coords,
        cityId: location.cityId.toString(),
        categoryId: location.categoryId?.toString()
    };
}