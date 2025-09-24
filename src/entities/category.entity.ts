import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
  Collection,
} from '@mikro-orm/core';
import { Transaction } from './transaction.entity.js';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from '../dtos/categories.dto.js';

@Entity()
export class Category {
  @ApiProperty({ example: 1 })
  @PrimaryKey()
  id!: number;

  @ApiProperty({ example: 'Groceries' })
  @Property()
  name!: string;

  @Property({ default: 'expense' })
  @ApiProperty({ example: 'income' })
  type!: Type;

  @Property({ default: 'now()' })
  createdAt?: Date = new Date();

  @OneToMany(() => Transaction, (transaction) => transaction.category)
  transactions = new Collection<Transaction>(this);
}
