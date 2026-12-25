import { Field, ID, ObjectType } from "@nestjs/graphql";

@ObjectType('Category') //GraphQL name
export class CategoryModel {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field()
    description: string;
}