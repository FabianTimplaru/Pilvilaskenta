import { User } from '../../users/entities/user.entity.js';
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToOne,
} from "typeorm";
import type { Relation } from 'typeorm';
import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

@Entity()
export class Profile {

    @ApiProperty({
        type: 'string',
        description: 'Unique id of each profile',
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440000',
        readOnly: true
    })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({
        type: 'string',
        description: 'Gender of the user',
        example: 'male'
    })
    @Column()
    gender: string;

    @ApiProperty({
        type: 'string',
        description: 'Profile photo of the user',
        example: 'https://example.com/images/profile.jpg'
    })
    @Column()
    photo: string;

    @ApiProperty({
        type: 'string',
        description: 'Date at which the profile was created.',
        format: 'date-time',
        example: '2026-12-26T12:00:00.000Z',
        readOnly: true
    })
    @CreateDateColumn()
    createdAt: Date;

    @ApiProperty({
        type: 'string',
        description: 'Date at which the profile was modified.',
        format: 'date-time',
        example: '2026-12-26T13:00:00.000Z',
        readOnly: true
    })
    @UpdateDateColumn({ name: 'modifiedAt' })
    updatedAt: Date;

    @ApiHideProperty()
    @OneToOne(() => User, (user) => user.profile)
    user: Relation<User>;
}