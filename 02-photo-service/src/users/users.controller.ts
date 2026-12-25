import { Controller, Get, Post, UnauthorizedException, UseGuards, Headers, Param, ParseUUIDPipe } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { User } from './entities/user.entity.js';
import { Body } from '@nestjs/common';
import { CreateUserWithProfile } from './dtos/create-user-with-profile.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import type { PublicUser } from './types/public-user.type.js';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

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
}
