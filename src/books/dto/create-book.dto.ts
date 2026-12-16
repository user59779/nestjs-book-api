import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateBookDto {
  @ApiProperty({
    example: 'The Hobbit',
    description: 'Book title',
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiProperty({
    example: 'J.R.R. Tolkien',
    description: 'Book author',
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  author: string;

  @ApiProperty({
    example: 'Fantasy',
    description: 'Book genre',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  genre: string;

  @ApiPropertyOptional({
    example: "A fantasy novel about a hobbit's adventure.",
    description: 'Book description',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example: 1937,
    description: 'Year when the book was published',
    minimum: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  publishedYear?: number;
}
