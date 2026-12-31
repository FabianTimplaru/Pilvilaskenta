import { CategoryDocument } from "../schema/categories.schema.js";
import { CategoryModel } from "../models/category.model.js";

export function mapCategoryModel(category: CategoryDocument): CategoryModel {
    return {
        id: category._id.toString(),
        name: category.name,
        description: category.description
    };
}