import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityRepository } from '@mikro-orm/core';
import { Category } from '../../entities/category.entity.js';
import { Type } from '../../dtos/categories.dto.js';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: EntityRepository<Category>,
  ) {}

  async create(name: string, type: Type) {
    const category = this.categoryRepo.create({ name, type });
    await this.categoryRepo.getEntityManager().persistAndFlush(category);
    return category;
  }

  async findAll() {
    return this.categoryRepo.findAll();
  }

  async findById(id: number) {
    return this.categoryRepo.findOne({ id });
  }
}
