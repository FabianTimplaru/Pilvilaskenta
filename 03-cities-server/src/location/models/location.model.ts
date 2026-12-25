import { Field, ID, ObjectType } from "@nestjs/graphql";

@ObjectType('Location') // GraphQL name
export class LocationModel {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field()
    description: string;

    @Field({ nullable: true })
    streetAddress?: string;

    @Field({ nullable: true })
    coords?: string;

    @Field()
    cityId: string;

    @Field({ nullable: true })
    categoryId?: string;
}