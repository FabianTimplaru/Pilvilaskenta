import { PartialType, InputType } from "@nestjs/graphql";
import { CreateCategoryDto } from "./create-category.dto.js";

@InputType()
export class UpdateCategoryDto extends PartialType(
    CreateCategoryDto,
    { skipNullProperties: false }
) { }