import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
  Collection,
} from '@mikro-orm/core';
import { Transaction } from './transaction.entity.js';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class User {
  @ApiProperty({ example: 1 })
  @PrimaryKey()
  id!: number;

  @ApiProperty({ example: 'test@example.com' })
  @Property({ unique: true })
  email!: string;

  @ApiProperty({ example: 'securePassword123' })
  @Property()
  password?: string;

  @ApiProperty({ example: 'INR' })
  @Property({ default: 'INR' })
  currencyPref?: string;

  @ApiProperty({ example: new Date() })
  @Property({ defaultRaw: 'now()' })
  createdAt?: Date = new Date();

  @ApiProperty({ example: new Date() })
  @Property({ onUpdate: () => new Date(), defaultRaw: 'now()' })
  updatedAt?: Date = new Date();

  @OneToMany(() => Transaction, (transaction) => transaction.user)
  transactions = new Collection<Transaction>(this);
}
