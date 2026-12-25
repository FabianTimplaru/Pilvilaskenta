import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common/decorators/core/index.js';
import { UsersService } from '../users/users.service.js';
import { UnauthorizedException } from '@nestjs/common/exceptions/index.js';
import { JWT_SECRET } from './jwt.config.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly usersService: UsersService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: JWT_SECRET
        });
    }

    async validate(payload: any): Promise<any> {
        // return { id: payload.id, username: payload.username };
        const user = await this.usersService.findUserById(payload.sub);
        if (!user) {
            throw new UnauthorizedException('User id not found');
        }
        return { id: user.id, username: user.email, name: user.name };
    }
}