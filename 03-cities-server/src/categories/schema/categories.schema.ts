import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import type { HydratedDocument } from "mongoose";

export type CategoryDocument = HydratedDocument<Category>;

@Schema({ collection: 'categories' })
export class Category {
    @Prop({
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 100
    })
    name: string;
    @Prop({
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 1000
    })
    description: string;
}

export const CategorySchema = SchemaFactory.createForClass(Category);