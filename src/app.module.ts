import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import mikroOrmConfig from './config/mikro-orm.config.js';
import { UsersModule } from './modules/users/users.module.js';
import { TransactionsModule } from './modules/transactions/transactions.module.js';
import { CategoriesModule } from './modules/categories/categories.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // makes it available in all modules
    }),
    MikroOrmModule.forRoot(mikroOrmConfig),
    UsersModule,
    TransactionsModule,
    CategoriesModule
  ],
  controllers:[AppController],
  providers:[AppService]
})
export class AppModule {}
