import { Entity, PrimaryKey, Property, OneToMany, Collection } from '@mikro-orm/core';
import { Transaction } from './transaction.entity.js';

@Entity()
export class Category {
  @PrimaryKey()
  id!: number;

  @Property()
  name!: string;

  @Property({ default: 'expense' })
  type!: 'income' | 'expense';

  @Property({ defaultRaw: 'now()' })
  createdAt: Date = new Date();

  @OneToMany(() => Transaction, (transaction) => transaction.category)
  transactions = new Collection<Transaction>(this);
}
