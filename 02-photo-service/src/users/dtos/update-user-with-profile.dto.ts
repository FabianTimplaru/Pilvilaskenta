import { PartialType } from "@nestjs/mapped-types";
import { CreateUserWithProfile } from "./create-user-with-profile.dto.js";

export class UpdateUserWithProfile extends PartialType(
    CreateUserWithProfile,
    { skipNullProperties: false }
) { }