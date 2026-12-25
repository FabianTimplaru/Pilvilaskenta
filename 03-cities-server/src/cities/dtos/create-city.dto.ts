import { Field, InputType } from "@nestjs/graphql";
import { IsString, MaxLength, MinLength } from "class-validator";

@InputType()
export class CreateCityDto {
    @Field()
    @IsString()
    @MinLength(2)
    name: string;

    @Field()
    @IsString()
    @MinLength(2)
    @MaxLength(2)
    country_code: string;
}