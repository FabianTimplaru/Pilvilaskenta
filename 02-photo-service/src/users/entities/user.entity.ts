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

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column({ select: false })
    password: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn({ name: 'modifiedAt' })
    updatedAt: Date;

    @OneToOne(() => Profile, (profile) => profile.user, {
        cascade: true,
        onDelete: 'CASCADE',
    })
    @JoinColumn()
    profile: Relation<Profile>;

    @OneToMany(() => Photo, (photo) => photo.user)
    photos: Relation<Photo[]>;
}