import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BookResponseDto {
  @ApiProperty({
    example: 1,
    description: 'Unique book ID',
  })
  id: number;

  @ApiProperty({
    example: 'The Hobbit',
    description: 'Book title',
  })
  title: string;

  @ApiProperty({
    example: 'J.R.R. Tolkien',
    description: 'Book author',
  })
  author: string;

  @ApiProperty({
    example: 'Fantasy',
    description: 'Book genre',
  })
  genre: string;

  @ApiPropertyOptional({
    example: 'A fantasy adventure novel.',
    description: 'Book description',
    nullable: true,
  })
  description: string | null;

  @ApiPropertyOptional({
    example: 1937,
    description: 'Year when the book was published',
    nullable: true,
  })
  publishedYear: number | null;

  @ApiProperty({
    example: '2026-12-16T10:00:00.000Z',
    description: 'Date when the book was created',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2026-12-16T12:00:00.000Z',
    description: 'Date when the book was last updated',
  })
  updatedAt: Date;
}
