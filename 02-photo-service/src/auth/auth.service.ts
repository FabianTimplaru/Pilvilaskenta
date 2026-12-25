import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import type { PublicUser } from '../users/types/public-user.type.js';
import { sanitizeUser } from '../users/utils/sanitize-users.js';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) { }

    async validateUser(username: string, password: string): Promise<PublicUser | null> {
        const user = await this.usersService.findUserByUsername(username);

        if (!user) return null;
        const password_match = await bcrypt.compare(password, user.password);
        if (!password_match) return null;
        return sanitizeUser(user);
    }

    async login(user: PublicUser) {
        const payload = { username: user.email, sub: user.id };

        return {
            access_token: this.jwtService.sign(payload)
        };
    }
}
