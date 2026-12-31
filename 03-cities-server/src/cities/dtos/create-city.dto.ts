import { Field, InputType } from "@nestjs/graphql";
import { IsString, MaxLength, MinLength, Matches } from "class-validator";
import { Transform } from "class-transformer";

@InputType()
export class CreateCityDto {
    @Field()
    @IsString()
    @MinLength(2)
    @MaxLength(100)
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    name: string;

    @Field()
    @IsString()
    @MinLength(2)
    @MaxLength(2)
    @Matches(/^[A-Z]{2}$/)
    @Transform(({ value }) => typeof value === 'string' ? value.trim().toUpperCase() : value)
    country_code: string;
}