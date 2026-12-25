import { User } from '../entities/user.entity.js';

export type PublicUser = Omit<User, 'password'>;