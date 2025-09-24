import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { CategoriesService } from './categories.service.js';
import { CreateCategoryDto } from '../../dtos/categories.dto.js';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Category } from '../../entities/category.entity.js';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new category' })
  @ApiResponse({
    status: 201,
    description: 'Category created successfully',
    type: Category,
  })
  async create(@Body() createCategoryBody: CreateCategoryDto) {
    return this.categoriesService.create(
      createCategoryBody.name,
      createCategoryBody.type,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get all categories' })
  @ApiResponse({
    status: 200,
    description: 'List of categories',
    type: [Category],
  })
  async findAll() {
    return this.categoriesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a category by ID' })
  @ApiResponse({ status: 200, description: 'Category found', type: Category })
  async findOne(@Param('id') id: number) {
    return this.categoriesService.findById(id);
  }
}
