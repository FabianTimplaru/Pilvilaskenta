import { ArrayUnique, IsArray, IsEmail, IsNotEmpty, IsString, IsUrl, MaxLength } from "class-validator";

export class CreatePhotoDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    name: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    location: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(1000)
    description: string;

    @IsUrl()
    url: string;

    @IsEmail()
    userEmail: string;

    @IsArray()
    @ArrayUnique()
    @IsString({ each: true })
    @IsNotEmpty({ each: true })
    categories: string[];
}