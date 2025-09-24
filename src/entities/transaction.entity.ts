import { Entity, PrimaryKey, Property, ManyToOne } from '@mikro-orm/core';
import { User } from './user.entity.js';
import { Category } from './category.entity.js';
import { ApiProperty } from '@nestjs/swagger';
import type { Rel } from '@mikro-orm/core';

@Entity()
export class Transaction {
  @ApiProperty({ example: 1 })
  @PrimaryKey()
  id!: number;

  @ApiProperty({ example: 500.75 })
  @Property()
  amount!: number;

  @ApiProperty({ example: '2025-09-24T10:00:00Z' })
  @Property({ default: 'now()' })
  date?: Date = new Date();

  @ApiProperty({ example: 'Grocery shopping at Big Bazaar' })
  @Property({ nullable: true })
  description?: string;

  @ManyToOne(() => User)
  user!: Rel<User>;

  @ManyToOne(() => Category)
  category!: Rel<Category>;
}
