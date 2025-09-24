import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateTransactionDto {
  @ApiProperty({ example: 250.5 })
  @IsNumber()
  amount: number;

  @ApiProperty({ example: '2025-09-24T14:00:00Z' })
  @IsDate()
  @IsOptional()
  date?: Date;

  @ApiProperty({ example: 'Bought fruits and veggies' })
  @IsString()
  description?: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  userId: number;

  @ApiProperty({ example: 2 })
  @IsNumber()
  categoryId: number;
}
