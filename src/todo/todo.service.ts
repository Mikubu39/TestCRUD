import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo, TodoDocument } from '../schemas/todo.schema';
import { CreateTodoDto} from '../dto/create-todo.dto';
import { UpdateTodoDto} from '../dto/update-todo.dto';
import { QueryTodoDto} from '../dto/query-todo.dto';

@Injectable()
export class TodoService {
    constructor(@InjectModel(Todo.name) private todoModel: Model<TodoDocument>){}

    async create(createDto: CreateTodoDto) {
    const todo = new this.todoModel(createDto);
    return todo.save();
  }

  async findAll(query: QueryTodoDto) {
    const { search, status, limit = 10, offset = 0 } = query;

    const filter: any = {};
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.todoModel.find(filter).skip((offset)).limit(limit).exec(),
      this.todoModel.countDocuments(filter),
    ]);
    const totalPages = total > 0 ? Math.ceil(total / limit) : null;
    return {
      items,
      meta: {
        limit:  limit,
        offset: offset,
        total,
        totalPages: totalPages,
      },
    };
  }

  async findOne(id: string) {
    const todo = await this.todoModel.findById(id).exec();
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async update(id: string, updateDto: UpdateTodoDto) {
    const todo = await this.todoModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async remove(id: string) {
    const todo = await this.todoModel.findByIdAndDelete(id).exec();
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }
}