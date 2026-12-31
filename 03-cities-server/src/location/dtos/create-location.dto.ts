import { Field, ID, InputType } from "@nestjs/graphql";
import { IsMongoId, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { Transform } from "class-transformer";

@InputType()
export class CreateLocationDto {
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

    @Field(() => String, { nullable: true })
    @IsString()
    @IsOptional()
    @MaxLength(200)
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    streetAddress?: string | null;

    @Field(() => String, { nullable: true })
    @IsString()
    @IsOptional()
    @MaxLength(60)
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    coords?: string | null;

    @Field(() => ID)
    @IsMongoId()
    cityId: string;

    @Field(() => ID, { nullable: true })
    @IsOptional()
    @IsMongoId()
    categoryId?: string | null;
}