import {  Injectable,  NotFoundException,  ForbiddenException} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo, TodoDocument } from '../schemas/todo.schema';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { QueryTodoDto } from './dto/query-todo.dto';

@Injectable()
export class TodoService {
  constructor(@InjectModel(Todo.name) private todoModel: Model<TodoDocument>) {}

 async create(createTodoDto: CreateTodoDto, userId: string) {
  const newTodo = new this.todoModel({
    ...createTodoDto,
    owner: userId,
  });
  return newTodo.save();
}

async findAll(query: QueryTodoDto, userId: string) {
  const { search, limit, offset } = query;

  const filter: any = { owner: userId };
  if (search) {
    filter.title = { $regex: search, $options: 'i' };
  }

  const todos = await this.todoModel
    .find(filter)
    .skip(Number(offset) || 0)
    .limit(Number(limit) || 10);

  return todos;
}

async findOne(id: string, userId: string) {
  return this.todoModel.findOne({ _id: id, owner: userId });
}

async update(id: string, updateTodoDto: UpdateTodoDto, userId: string) {
  return this.todoModel.findOneAndUpdate(
    { _id: id, owner: userId },
    { $set: updateTodoDto },
    { new: true },
  );
}

async remove(id: string, userId: string) {
  return this.todoModel.findOneAndDelete({ _id: id, owner: userId });
}
}
