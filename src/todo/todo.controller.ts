import { Controller, Get, Post, Put, Delete, Param, Body, Query, HttpStatus } from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto} from '../dto/create-todo.dto';
import { UpdateTodoDto} from '../dto/update-todo.dto';
import { QueryTodoDto} from '../dto/query-todo.dto';

@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  async create(@Body() dto: CreateTodoDto) {
    const todo = await this.todoService.create(dto);
    return { statusCode: HttpStatus.CREATED, data: todo };
  }

  @Get()
  async findAll(@Query() query: QueryTodoDto) {
    const result = await this.todoService.findAll(query);
    return { statusCode: HttpStatus.OK, data: result };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const todo = await this.todoService.findOne(id);
    return { statusCode: HttpStatus.OK, data: todo };
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateTodoDto) {
    const todo = await this.todoService.update(id, dto);
    return { statusCode: HttpStatus.OK, data: todo };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const todo = await this.todoService.remove(id);
    return { statusCode: HttpStatus.OK, data: todo };
  }
}
