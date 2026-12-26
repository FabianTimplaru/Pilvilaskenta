import { IsString } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CreateProfileDto {
    @ApiProperty({
        type: 'string',
        description: 'Gender of the user.',
        example: 'male'
    })
    @IsString()
    gender: string;

    @ApiProperty({
        type: 'string',
        description: 'Profile photo of the user.',
        example: 'https://example.com/images/profile.jpg',
    })
    @IsString()
    photo: string;
}