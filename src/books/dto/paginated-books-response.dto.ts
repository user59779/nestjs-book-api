import { ApiProperty } from '@nestjs/swagger';

import { BookResponseDto } from './book-response.dto.js';
import { PaginationMetaDto } from './pagination-meta.dto.js';

export class PaginatedBooksResponseDto {
  @ApiProperty({
    type: [BookResponseDto],
    description: 'List of books',
  })
  data: BookResponseDto[];

  @ApiProperty({
    type: PaginationMetaDto,
    description: 'Pagination information',
  })
  meta: PaginationMetaDto;
}
