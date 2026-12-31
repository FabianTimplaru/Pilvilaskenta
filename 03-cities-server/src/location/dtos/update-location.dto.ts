import { PartialType, InputType } from "@nestjs/graphql";
import { CreateLocationDto } from "./create-location.dto.js";

@InputType()
export class UpdateLocationDto extends PartialType(
    CreateLocationDto,
    { skipNullProperties: false }
) { }