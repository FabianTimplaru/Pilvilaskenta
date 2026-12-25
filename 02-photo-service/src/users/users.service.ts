import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserWithProfile } from './dtos/create-user-with-profile.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { ProfilesService } from '../profiles/profiles.service.js';
import * as bcrypt from 'bcrypt';
import type { PublicUser } from './types/public-user.type.js';
import { sanitizeUser } from './utils/sanitize-users.js';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private usersRepository: Repository<User>, private readonly profilesService: ProfilesService) { }

    // Insert a new user along with their profile into the database
    // This method is used by the UsersController to create a new user
    async insertUserWithProfile(createUserWithProfile: CreateUserWithProfile): Promise<PublicUser> {
        const exists = await this.usersRepository.findOne({ where: { email: createUserWithProfile.email } });
        if (exists) {
            throw new Error('Email already taken');
        }

        // TODO: surround with try - catch and remove profile if needed
        const profile = await this.profilesService.insertProfile(createUserWithProfile.gender, createUserWithProfile.photo);
        const user = new User();
        user.name = createUserWithProfile.name;
        user.email = createUserWithProfile.email;
        // user.password = createUserWithProfile.password;
        user.password = await bcrypt.hash(createUserWithProfile.password, 10);
        user.profile = profile;

        const savedUser = await this.usersRepository.save(user);
        return sanitizeUser(savedUser);
    }

    // Get all users with their profiles
    async getUsers(): Promise<User[]> {
        return this.usersRepository.find({ relations: { profile: true } });
    }

    // Find user by username (email) and include password for authentication
    // This method is used by the local strategy for authentication
    async findUserByUsername(username: string): Promise<User | null> {
        return await this.usersRepository
            .createQueryBuilder('user')
            .addSelect('user.password')
            .where('user.email = :email', { email: username })
            .getOne();
    }

    // Find user by ID and include profile
    async findUserById(id: string): Promise<User | null> {
        return await this.usersRepository.findOne({
            where: { id },
            relations: { profile: true }
        });
    }

    // Initialize the first database user
    // This method should only be called once during the initial setup of the application
    async initializeAdmin(
        createUserWithProfile: CreateUserWithProfile
    ): Promise<PublicUser> {
        const usersCount = await this.usersRepository.count();
        if (usersCount > 0) {
            throw new ConflictException('Database already contains users!');
        }

        return await this.insertUserWithProfile(createUserWithProfile);
    }
}
