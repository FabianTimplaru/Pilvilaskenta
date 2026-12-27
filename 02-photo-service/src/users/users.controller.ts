import {
    Controller,
    Get,
    Post,
    UnauthorizedException,
    UseGuards,
    Headers,
    Param,
    ParseUUIDPipe,
    Patch,
    Delete,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { Body } from '@nestjs/common';
import { CreateUserWithProfile } from './dtos/create-user-with-profile.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import type { PublicUser } from './types/public-user.type.js';
import { UpdateUserWithProfile } from './dtos/update-user-with-profile.dto.js';
import {
    ApiTags,
    ApiOperation,
    ApiHeader,
    ApiCreatedResponse,
    ApiBadRequestResponse,
    ApiUnauthorizedResponse,
    ApiConflictResponse,
    ApiBearerAuth,
    ApiOkResponse,
    ApiNotFoundResponse,
    ApiParam,
    ApiNoContentResponse
} from '@nestjs/swagger';
import { User } from './entities/user.entity.js';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    // Create a new user along with their profile
    @ApiTags('Users')
    @ApiOperation({
        summary: 'Create a new user',
        description: "Creates a new user and associated profile. The user's email address must be unique. Requires JWT authentication."
    })
    @ApiBearerAuth()
    @ApiCreatedResponse({
        description: 'User and associated profile successfully created.',
        type: User
    })
    @ApiBadRequestResponse({
        description: 'Invalid request body or validation failure.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiConflictResponse({
        description: 'A user with the provided email address already exists.'
    })
    @Post()
    @UseGuards(JwtAuthGuard)
    async createUser(
        @Body() createUserWithProfile: CreateUserWithProfile
    ): Promise<PublicUser> {
        return await this.usersService.insertUserWithProfile(createUserWithProfile);
    }

    // Get all users with their profiles
    @ApiTags('Users')
    @ApiOperation({
        summary: 'Retrieve all users',
        description: 'Retrieves all registered users and their associated profiles. Password hashes are excluded from the response.'
    })
    @ApiOkResponse({
        description: 'Users and associated profiles successfully retrieved.',
        type: [User]
    })
    @Get()
    async getUsers(): Promise<PublicUser[]> {
        return await this.usersService.getUsers();
    }

    // Get user by ID and include profile
    @ApiTags('Users')
    @ApiOperation({
        summary: 'Retrieve a user by ID',
        description: "Retrieves a specific user and their associated profile using the user's unique UUID identifier."
    })
    @ApiOkResponse({
        description: 'User and associated profile successfully retrieved.',
        type: User
    })
    @ApiBadRequestResponse({
        description: 'Invalid user UUID.'
    })
    @ApiNotFoundResponse({
        description: 'No user found with the provided ID.'
    })
    @ApiParam({
        name: 'id',
        description: 'Unique UUID identifier of the user.',
        required: true,
        type: 'string',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @Get(':id')
    async getUserById(@Param('id', ParseUUIDPipe) id: string): Promise<PublicUser> {
        return await this.usersService.getUserById(id);
    }

    //Endpoint to initialize the first user in the database
    @ApiTags('Bootstrap')
    @ApiOperation({
        summary: 'Initialize the first user',
        description: 'Initializes the database with its first user and associated profile. Requires a valid initialization secret and can only be executed when the users table is empty.'
    })
    @ApiHeader({
        name: 'x-init-secret',
        description: 'Initialization secret configured through the INIT_SECRET environment variable.',
        required: true
    })
    @ApiCreatedResponse({
        description: 'First user and associated profile successfully created.',
        type: User
    })
    @ApiBadRequestResponse({
        description: 'Invalid request body or validation failure.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing or invalid initialization secret.'
    })
    @ApiConflictResponse({
        description: 'Initialization is not permitted because the database already contains users.'
    })
    @Post('/initialize')
    async initializeAdmin(
        @Body() createAdmin: CreateUserWithProfile,
        @Headers('x-init-secret') initSecret: string
    ): Promise<PublicUser> {
        if (!process.env.INIT_SECRET || process.env.INIT_SECRET !== initSecret) {
            throw new UnauthorizedException('Not authorised!');
        }
        return await this.usersService.initializeAdmin(createAdmin);
    }

    // Update user by ID with the provided data
    @ApiTags('Users')
    @ApiOperation({
        summary: 'Update a user by ID',
        description: 'Partially updates an existing user and their associated profile. Only provided fields are modified. Requires JWT authentication.'
    })
    @ApiBearerAuth()
    @ApiOkResponse({
        description: 'User and associated profile successfully updated.',
        type: User
    })
    @ApiBadRequestResponse({
        description: 'Invalid user UUID, request body or validation failure.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiNotFoundResponse({
        description: 'No user found with the provided ID.'
    })
    @ApiConflictResponse({
        description: 'A user with the provided email address already exists.'
    })
    @ApiParam({
        name: 'id',
        description: 'Unique UUID identifier of the user.',
        required: true,
        type: 'string',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    async updateUser(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateUserWithProfile: UpdateUserWithProfile
    ): Promise<PublicUser> {
        return await this.usersService.updateUserById(id, updateUserWithProfile);
    }

    // Delete user by ID
    @ApiTags('Users')
    @ApiOperation({
        summary: 'Delete a user by ID',
        description: 'Permanently deletes an existing user and their associated profile. Requires JWT authentication.'
    })
    @ApiBearerAuth()
    @ApiNoContentResponse({
        description: 'User and associated profile successfully deleted.'
    })
    @ApiBadRequestResponse({
        description: 'Invalid user UUID.'
    })
    @ApiUnauthorizedResponse({
        description: 'Missing, invalid or expired JWT access token.'
    })
    @ApiConflictResponse({
        description: 'User cannot be deleted because they have associated photos'
    })
    @ApiNotFoundResponse({
        description: 'No user found with the provided ID.'
    })
    @ApiParam({
        name: 'id',
        description: 'Unique UUID identifier of the user.',
        required: true,
        type: 'string',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000'
    })
    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteUser(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
        return this.usersService.deleteUserById(id);
    }
}
