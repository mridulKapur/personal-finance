import { Entity, PrimaryKey, Property, ManyToOne } from '@mikro-orm/core';
import { User } from './user.entity.js';
import { Category } from './category.entity.js';
import type { Rel } from '@mikro-orm/core';

@Entity()
export class Transaction {
  @PrimaryKey()
  id!: number;

  @Property()
  amount!: number;

  @Property()
  date: Date = new Date();

  @Property({ nullable: true })
  note?: string;

  @ManyToOne(() => User)
  user!: Rel<User>;

  @ManyToOne(() => Category)
  category!: Rel<Category>;
}
