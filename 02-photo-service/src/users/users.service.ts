import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserWithProfile } from './dtos/create-user-with-profile.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { ProfilesService } from '../profiles/profiles.service.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private usersRepository: Repository<User>, private readonly profilesService: ProfilesService) { }

    async insertUserWithProfile(createUserWithProfile: CreateUserWithProfile): Promise<User> {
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

        console.log(`insertProfile: ${JSON.stringify(profile)}`);

        return await this.usersRepository.save(user);
    }

    async getUsers(): Promise<User[]> {
        return this.usersRepository.find({ relations: { profile: true } });
    }

    async findUserByUsername(username: string): Promise<User | null> {
        return await this.usersRepository.findOne({ where: { email: username } });
    }

    async findUserById(id: string): Promise<User | null> {
        return await this.usersRepository.findOneOrFail({ where: { id: id }, relations: { profile: true } });
    }

    //Initialize the first database user
    async initializeAdmin(
        createUserWithProfile: CreateUserWithProfile
    ): Promise<User> {
        const usersCount = await this.usersRepository.count();
        if (usersCount > 0) {
            throw new ConflictException('Database already contains users!');
        }

        return await this.insertUserWithProfile(createUserWithProfile);
    }
}
