import { ApiPropertyOptional } from '@nestjs/swagger';

import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class UpdateBookDto {
  @ApiPropertyOptional({
    example: 'The Hobbit',
    description: 'Book title',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title?: string;

  @ApiPropertyOptional({
    example: 'J.R.R. Tolkien',
    description: 'Book author',
    maxLength: 255,
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  author?: string;

  @ApiPropertyOptional({
    example: 'Fantasy',
    description: 'Book genre',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  genre?: string;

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
