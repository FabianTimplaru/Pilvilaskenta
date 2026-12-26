import type { Photo } from "../entities/photo.entity.js";

export function sanitizePhoto(photo: Photo) {
    return {
        id: photo.id,
        name: photo.name,
        location: photo.location,
        description: photo.description,
        url: photo.url,
        createdAt: photo.createdAt,
        updatedAt: photo.modifiedAt,
        user: {
            id: photo.user.id,
            name: photo.user.name,
            email: photo.user.email
        },
        categories: photo.categories
    };
}