import { Field, InputType } from "@nestjs/graphql";
import { IsString, MaxLength, MinLength } from "class-validator";

@InputType()
export class UpdateCityDto {
    @Field({ nullable: true })
    @IsString()
    @MinLength(2)
    name?: string;

    @Field({ nullable: true })
    @IsString()
    @MinLength(2)
    @MaxLength(2)
    country_code?: string;
}