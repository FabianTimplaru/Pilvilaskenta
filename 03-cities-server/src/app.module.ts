import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { CitiesModule } from './cities/cities.module.js';
import { LocationModule } from './location/location.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { MongooseModule } from '@nestjs/mongoose';

console.log(`Mongoose is: ${process.env.MONGO_URI}`);

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: 'schema.gql',
    }),
    CitiesModule,
    LocationModule,
    CategoriesModule,
    //ToDo: refactor: remove const uri
    MongooseModule.forRoot(process.env.MONGO_URI ?? 'mongodb://admin:Koodaus1@localhost:27017/cities-app-db?authSource=admin')
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }