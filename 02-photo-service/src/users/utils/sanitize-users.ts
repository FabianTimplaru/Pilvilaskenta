import { User } from '../entities/user.entity.js';
import { PublicUser } from '../types/public-user.type.js';

export function sanitizeUser(user: User): PublicUser {
    const { password, ...publicUser } = user;
    return publicUser;
}