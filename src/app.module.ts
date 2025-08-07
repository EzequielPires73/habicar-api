import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { VehiclesBrandsModule } from './modules/vehicles-brands/vehicles-brands.module';
import { VehiclesModelsModule } from './modules/vehicles-models/vehicles-models.module';
import { CitiesModule } from './modules/cities/cities.module';
import { StatesModule } from './modules/states/states.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { BanksModule } from './modules/banks/banks.module';
import { AuthModule } from './auth/auth.module';
import { PropertiesModule } from './modules/properties/properties.module';
import { VehiclesModule } from './modules/vehicles/vehicles.module';
import { AddressModule } from './modules/address/address.module';
import { VehiclesVersionsModule } from './modules/vehicles-versions/vehicles-versions.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', ''),
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DATABASE_HOST,
      port: 3306,
      username: process.env.DATABASE_USERNAME,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      entities: ["dist/**/*.entity{.ts,.js}"],
      synchronize: true,
    }),
    UsersModule, VehiclesBrandsModule, VehiclesModelsModule, CitiesModule, StatesModule, BanksModule, AuthModule, PropertiesModule, VehiclesModule, AddressModule, VehiclesVersionsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
