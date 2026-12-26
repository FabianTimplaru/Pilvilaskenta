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

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    // Create a new user along with their profile
    @Post()
    @UseGuards(JwtAuthGuard)
    async createUser(
        @Body() createUserWithProfile: CreateUserWithProfile
    ): Promise<PublicUser> {
        return await this.usersService.insertUserWithProfile(createUserWithProfile);
    }

    // Get all users with their profiles
    @Get()
    async getUsers(): Promise<PublicUser[]> {
        return await this.usersService.getUsers();
    }

    // Get user by ID and include profile
    @Get(':id')
    async getUserById(@Param('id', ParseUUIDPipe) id: string): Promise<PublicUser> {
        return await this.usersService.getUserById(id);
    }

    //Endpoint to initialize the first user in the database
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
    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    async updateUser(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateUserWithProfile: UpdateUserWithProfile
    ): Promise<PublicUser> {
        return await this.usersService.updateUserById(id, updateUserWithProfile);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteUser(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
        return this.usersService.deleteUserById(id);
    }
}
