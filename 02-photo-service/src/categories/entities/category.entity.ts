import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToMany
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Photo } from '../../photos/entities/photo.entity.js';
import { ApiProperty, ApiHideProperty } from '@nestjs/swagger';

@Entity()
export class Category {
    @ApiProperty({
        type: 'string',
        format: 'uuid',
        description: 'Unique identifier for the category',
        example: '550e8400-e29b-41d4-a716-446655440000',
        readOnly: true
    })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({
        type: 'string',
        description: 'Name of the category',
        example: 'Nature'
    })
    @Column({ unique: true, nullable: false })
    name: string;

    @ApiProperty({
        type: 'string',
        description: 'Description of the category',
        example: 'Photographs of natural landscapes and wildlife.'
    })
    @Column({ type: 'text', nullable: false })
    description: string;

    @ApiProperty({
        type: 'string',
        description: 'Date at which the category was created.',
        format: 'date-time',
        example: '2026-12-26T12:00:00.000Z',
        readOnly: true
    })
    @CreateDateColumn()
    createdAt: Date;

    @ApiProperty({
        type: 'string',
        description: 'Date at which the category was last updated.',
        format: 'date-time',
        example: '2026-12-26T12:00:00.000Z',
        readOnly: true
    })
    @UpdateDateColumn({ name: 'modifiedAt' })
    updatedAt: Date;

    @ApiHideProperty()
    @ManyToMany(() => Photo, (photo) => photo.categories)
    photos: Relation<Photo[]>;
}