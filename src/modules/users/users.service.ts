import { User } from '../../entities/user.entity.js';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityRepository } from '@mikro-orm/postgresql';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: EntityRepository<User>,
  ) {}

  async create(email: string, password: string) {
    const user = this.userRepo.create({ email, password });
    await this.userRepo.getEntityManager().persistAndFlush(user);
    return user;
  }

  async findAll() {
    return this.userRepo.findAll();
  }
}
