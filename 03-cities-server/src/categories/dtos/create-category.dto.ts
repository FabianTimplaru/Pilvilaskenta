import { Field, InputType } from "@nestjs/graphql";
import { IsString, MaxLength, MinLength } from "class-validator";

@InputType()
export class CreateCategoryDto {
    @Field()
    @IsString()
    @MinLength(2)
    name: string;

    @Field()
    @IsString()
    @MinLength(2)
    description: string;
}