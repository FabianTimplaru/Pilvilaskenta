import { Field, ID, ObjectType } from "@nestjs/graphql";

@ObjectType('City') //GraphQL name
export class CityModel {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field()
    country_code: string;
}