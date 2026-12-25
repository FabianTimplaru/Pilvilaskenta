import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common/decorators/core/index.js';
import { UsersService } from '../users/users.service.js';
import { UnauthorizedException } from '@nestjs/common/exceptions/index.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly usersService: UsersService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET || 'secretKey'
        });

    }

    async validate(payload: any): Promise<any> {
        // return { id: payload.id, username: payload.username };
        const user = await this.usersService.findUserById(payload.sub);
        if (!user) {
            throw new UnauthorizedException('User id not found');
        }
        console.log(`jwt validate username: ${payload.username}, sub: ${payload.sub}, user: ${JSON.stringify(user)}`);
        return { id: user.id, username: user.email, name: user.name };
    }
}