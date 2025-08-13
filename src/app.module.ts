import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://Flatbee:Flatbee@cluster0.bwhsu2g.mongodb.net/Flat?retryWrites=true&w=majority&appName=Cluster0'), // Change to your DB
    AuthModule
  ],
})
export class AppModule {}
