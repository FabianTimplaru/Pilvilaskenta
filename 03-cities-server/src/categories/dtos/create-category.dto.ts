import { Field, InputType } from "@nestjs/graphql";
import { IsString, MaxLength, MinLength } from "class-validator";
import { Transform } from "class-transformer";

@InputType()
export class CreateCategoryDto {
    @Field()
    @IsString()
    @MinLength(2)
    @MaxLength(100)
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    name: string;

    @Field()
    @IsString()
    @MinLength(2)
    @MaxLength(1000)
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    description: string;
}