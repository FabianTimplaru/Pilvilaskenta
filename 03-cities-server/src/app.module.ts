import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { CitiesModule } from './cities/cities.module.js';
import { LocationModule } from './location/location.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { MongooseModule } from '@nestjs/mongoose';
import 'dotenv/config';

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  throw new Error('Database URL not set up!');
}

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: 'schema.gql',
    }),
    CitiesModule,
    LocationModule,
    CategoriesModule,
    MongooseModule.forRoot(mongoUri)
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }