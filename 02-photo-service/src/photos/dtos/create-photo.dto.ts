import { ArrayUnique, IsArray, IsEmail, IsNotEmpty, IsString, IsUrl, MaxLength } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CreatePhotoDto {
    @ApiProperty({
        type: 'string',
        description: 'Name of the photo.',
        example: 'Olive trees',
        minLength: 1,
        maxLength: 100
    })
    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    name: string;

    @ApiProperty({
        type: 'string',
        description: 'Location where the photo was taken.',
        example: 'Stavros, Greece',
        minLength: 1,
        maxLength: 100

    })
    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    location: string;

    @ApiProperty({
        type: 'string',
        description: 'Description of the photo.',
        example: 'While gallivanting through the hills surrounding the city, we stumbled upon an olive orchard and decided to immortalize the moment.',
        minLength: 1,
        maxLength: 1000
    })
    @IsNotEmpty()
    @IsString()
    @MaxLength(1000)
    description: string;

    @ApiProperty({
        type: 'string',
        description: 'URL where the photo can be accessed.',
        example: 'https://example.com/images/olive-trees.jpg',
        format: 'uri'
    })
    @IsUrl()
    url: string;

    @ApiProperty({
        type: 'string',
        description: 'Email address of the authenticated user who will own the photo.',
        example: 'john@example.com',
        format: 'email'
    })
    @IsEmail()
    userEmail: string;

    @ApiProperty({
        description: 'Names of the categories assigned to the photo',
        example: ['Nature', 'Travel'],
        type: [String]
    })
    @IsArray()
    @ArrayUnique()
    @IsString({ each: true })
    @IsNotEmpty({ each: true })
    categories: string[];
}