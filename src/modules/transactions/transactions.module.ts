import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service.js';
import { TransactionsController } from './transactions.controller.js';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Transaction } from '../../entities/transaction.entity.js';
import { User } from '../../entities/user.entity.js';
import { Category } from '../../entities/category.entity.js';

@Module({
  imports: [MikroOrmModule.forFeature([Transaction, User, Category])],
  providers: [TransactionsService],
  controllers: [TransactionsController],
  exports: [TransactionsService],
})
export class TransactionsModule {}
