import { Profile } from '../../profiles/entities/profile.entity.js';
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToOne,
    JoinColumn,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Photo } from '../../photos/entities/photo.entity.js';
import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

@Entity()
export class User {
    @ApiProperty({
        type: 'string',
        format: 'uuid',
        description: 'Unique identifier for the user',
        example: '123e4567-e89b-12d3-a456-426614174000',
        readOnly: true
    })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({
        type: 'string',
        description: 'Name of the user',
        example: 'John Smith'
    })
    @Column()
    name: string;

    @ApiProperty({
        type: 'string',
        format: 'email',
        description: 'Unique e-mail address of the user',
        example: 'john@example.com',
    })
    @Column({ unique: true })
    email: string;

    @ApiHideProperty()
    @Column({ select: false })
    password: string;

    @ApiProperty({
        type: 'string',
        description: 'Date at which the user was created.',
        format: 'date-time',
        example: '2026-12-26T12:00:00.000Z',
        readOnly: true
    })
    @CreateDateColumn()
    createdAt: Date;

    @ApiProperty({
        type: 'string',
        description: 'Date at which the user was last updated.',
        format: 'date-time',
        example: '2026-12-26T12:00:00.000Z',
        readOnly: true
    })
    @UpdateDateColumn({ name: 'modifiedAt' })
    updatedAt: Date;

    @ApiProperty({
        type: () => Profile,
        description: 'Profile associated with the user.'
    })
    @OneToOne(() => Profile, (profile) => profile.user, {
        cascade: true,
        onDelete: 'CASCADE',
    })
    @JoinColumn()
    profile: Relation<Profile>;

    @ApiHideProperty()
    @OneToMany(() => Photo, (photo) => photo.user)
    photos: Relation<Photo[]>;
}