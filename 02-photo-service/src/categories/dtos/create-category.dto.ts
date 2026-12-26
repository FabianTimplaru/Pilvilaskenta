import { IsNotEmpty, IsString, MaxLength } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
    @ApiProperty({
        type: 'string',
        description: 'Unique name of the photo category.',
        example: 'Nature',
        minLength: 1,
        maxLength: 100
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name: string;

    @ApiProperty({
        type: 'string',
        description: 'Description of the photo category.',
        example: 'Photos of landscapes, wildlife and natural environments.',
        minLength: 1,
        maxLength: 1000
    })
    @IsString()
    @IsNotEmpty()
    @MaxLength(1000)
    description: string;
}