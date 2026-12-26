import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
    ManyToMany,
    JoinTable
} from 'typeorm';
import type { Relation } from 'typeorm';
import { User } from '../../users/entities/user.entity.js';
import { Category } from '../../categories/entities/category.entity.js';
import { ApiProperty } from '@nestjs/swagger';

@Entity('photos')
export class Photo {
    @ApiProperty({
        type: 'string',
        format: 'uuid',
        description: 'Unique identifier for the photo',
        example: '550e8400-e29b-41d4-a716-446655440000',
        readOnly: true
    })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({
        type: 'string',
        description: 'Name of the photo',
        example: 'Olive trees'
    })
    @Column({ nullable: false })
    name: string;

    @ApiProperty({
        type: 'string',
        description: 'Location where the photo was taken',
        example: 'Stavros, Greece'
    })
    @Column({ nullable: false })
    location: string;

    @ApiProperty({
        type: 'string',
        description: 'Description of the photo',
        example: 'Olive trees growing on the Greek hills.'
    })
    @Column({ type: 'text', nullable: false })
    description: string;

    @ApiProperty({
        type: 'string',
        description: 'URL of the photo',
        example: 'https://example.com/images/olive-trees.jpg',
        format: 'uri'
    })
    @Column({ type: 'text', nullable: false })
    url: string;

    @ApiProperty({
        type: 'string',
        description: 'Date at which the photo was created.',
        format: 'date-time',
        example: '2026-12-26T12:00:00.000Z',
        readOnly: true
    })
    @CreateDateColumn()
    createdAt: Date;

    @ApiProperty({
        type: 'string',
        name: 'updatedAt',
        description: 'Date at which the photo was last updated.',
        format: 'date-time',
        example: '2026-12-26T12:00:00.000Z',
        readOnly: true
    })
    @UpdateDateColumn()
    modifiedAt: Date;

    @ApiProperty({
        type: 'object',
        description: 'Owner of the photo.',
        properties: {
            id: {
                type: 'string',
                format: 'uuid',
                example: '550e8400-e29b-41d4-a716-446655440000'
            },
            name: {
                type: 'string',
                example: 'John Smith'
            },
            email: {
                type: 'string',
                format: 'email',
                example: 'john@example.com'
            }
        },
        required: ['id', 'name', 'email']
    })
    @ManyToOne(() => User, (user) => user.photos, {
        nullable: false,
        onDelete: 'RESTRICT'
    })
    @JoinColumn({ name: 'userId' })
    user: Relation<User>;

    @ApiProperty({
        type: () => Category,
        isArray: true,
        description: 'Categories associated with the photo.'
    })
    @ManyToMany(() => Category, (category) => category.photos, {
        cascade: false
    })
    @JoinTable({
        name: 'photo_categories_category',
        joinColumn: { name: 'photoId', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'categoryId', referencedColumnName: 'id' }
    })
    categories: Relation<Category[]>;
}