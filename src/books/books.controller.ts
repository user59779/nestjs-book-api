import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';

import { BooksService } from './books.service.js';

import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { BookQueryDto } from './dto/book-query.dto.js';

import { BookResponseDto } from './dto/book-response.dto.js';
import { PaginatedBooksResponseDto } from './dto/paginated-books-response.dto.js';

@ApiTags('Books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiOperation({ summary: 'Get all books' })
  @ApiOkResponse({
    description: 'List of books with pagination metadata',
    type: PaginatedBooksResponseDto,
  })
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by book title',
  })
  @ApiQuery({
    name: 'author',
    required: false,
    type: String,
    description: 'Filter by author',
  })
  @ApiQuery({
    name: 'genre',
    required: false,
    type: String,
    description: 'Filter by genre',
  })
  @ApiQuery({
    name: 'sortBy',
    required: false,
    enum: ['title', 'author', 'publishedYear', 'createdAt'],
    description: 'Field used for sorting',
  })
  @ApiQuery({
    name: 'sortOrder',
    required: false,
    enum: ['asc', 'desc'],
    description: 'Sorting direction',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10, maximum: 100)',
  })
  @ApiBadRequestResponse({ description: 'Invalid query parameters' })
  findAll(@Query() query: BookQueryDto) {
    return this.booksService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Book ID' })
  @ApiOkResponse({
    description: 'Book found',
    type: BookResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid book ID' })
  @ApiNotFoundResponse({ description: 'Book not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiCreatedResponse({
    description: 'Book successfully created',
    type: BookResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid book data' })
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a book' })
  @ApiParam({ name: 'id', type: Number, description: 'Book ID' })
  @ApiOkResponse({
    description: 'Book successfully updated',
    type: BookResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid book ID or data' })
  @ApiNotFoundResponse({ description: 'Book not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBookDto: UpdateBookDto,
  ) {
    return this.booksService.update(id, updateBookDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a book' })
  @ApiParam({ name: 'id', type: Number, description: 'Book ID' })
  @ApiOkResponse({
    description: 'Book successfully deleted',
    type: BookResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid book ID' })
  @ApiNotFoundResponse({ description: 'Book not found' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.remove(id);
  }
}
