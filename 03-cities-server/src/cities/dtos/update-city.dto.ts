import { PartialType, InputType } from "@nestjs/graphql";
import { CreateCityDto } from "./create-city.dto.js";

@InputType()
export class UpdateCityDto extends PartialType(
    CreateCityDto,
    { skipNullProperties: false }
) { }