import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import type { HydratedDocument } from "mongoose";
import { Schema as MongooseSchema, Types } from 'mongoose';

export type LocationDocument = HydratedDocument<Location>;

@Schema({ collection: 'locations' })
export class Location {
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

    @Prop({
        required: false,
        trim: true,
        maxLength: 200
    })
    streetAddress?: string;

    @Prop({
        required: false,
        trim: true,
        maxLength: 60
    })
    coords?: string;

    @Prop({
        type: MongooseSchema.Types.ObjectId,
        ref: 'City',
        required: true,
        index: true
    })
    cityId: Types.ObjectId;

    @Prop({
        type: MongooseSchema.Types.ObjectId,
        ref: 'Category',
        required: false,
        index: true
    })
    categoryId?: Types.ObjectId;
}

export const LocationSchema = SchemaFactory.createForClass(Location);