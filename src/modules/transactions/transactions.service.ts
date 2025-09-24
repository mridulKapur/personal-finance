import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityRepository } from '@mikro-orm/core';
import { Transaction } from '../../entities/transaction.entity.js';
import { User } from '../../entities/user.entity.js';
import { Category } from '../../entities/category.entity.js';
import { CreateTransactionDto } from '../../dtos/transactions.dto.js';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepo: EntityRepository<Transaction>,
    @InjectRepository(User)
    private readonly userRepo: EntityRepository<User>,
    @InjectRepository(Category)
    private readonly categoryRepo: EntityRepository<Category>,
  ) {}

  async create(dto: CreateTransactionDto) {
    const user = await this.userRepo.findOneOrFail({ id: dto.userId });
    const category = await this.categoryRepo.findOneOrFail({
      id: dto.categoryId,
    });

    const transaction = this.transactionRepo.create({
      amount: dto.amount,
      description: dto.description,
      user,
      category,
    });

    await this.transactionRepo.getEntityManager().persistAndFlush(transaction);
    return transaction;
  }

  async findAll() {
    return this.transactionRepo.findAll({ populate: ['user', 'category'] });
  }

  async findById(id: number) {
    return this.transactionRepo.findOne(
      { id },
      { populate: ['user', 'category'] },
    );
  }
}
