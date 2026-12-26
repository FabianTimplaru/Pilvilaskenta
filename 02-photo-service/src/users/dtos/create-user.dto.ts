import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({
        type: 'string',
        description: 'Full name of the user.',
        example: 'John Smith',
        minLength: 1,
        maxLength: 100
    })
    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    name: string;

    @ApiProperty({
        type: 'string',
        description: 'Unique email address of the user.',
        example: 'john@example.com',
        format: 'email'
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        type: 'string',
        description: 'Password used for authentication.',
        example: 'Password123!',
        format: 'password',
        minLength: 6,
        maxLength: 16,
        writeOnly: true
    })
    @MinLength(6)
    @MaxLength(16)
    @IsString()
    password: string;
}