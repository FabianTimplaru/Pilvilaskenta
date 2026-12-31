import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import type { HydratedDocument } from "mongoose";

export type CityDocument = HydratedDocument<City>;

@Schema({ collection: 'cities' })
export class City {
    @Prop({
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 100,
    })
    name: string;

    @Prop({
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 2,
        uppercase: true,
        index: true,
        match: /^[A-Z]{2}$/
    })
    country_code: string;
}

export const CitySchema = SchemaFactory.createForClass(City);