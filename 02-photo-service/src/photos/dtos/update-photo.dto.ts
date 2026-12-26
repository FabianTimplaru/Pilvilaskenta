import { PartialType, OmitType } from "@nestjs/mapped-types";
import { CreatePhotoDto } from "./create-photo.dto.js";

export class UpdatePhotoDto extends PartialType(
    OmitType(CreatePhotoDto, ['userEmail'] as const),
    { skipNullProperties: false }
) { }