import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types} from 'mongoose';
import { TodoStatus } from 'src/common/enum/todo.enums';
import { User } from '../schemas/user.schema'
export type TodoDocument = Todo & Document;


@Schema({ timestamps: true })
export class Todo {
  @Prop({ required: true })
  title: string;

  @Prop()
  content: string;

  @Prop({ type: String, enum: TodoStatus, default: TodoStatus.PENDING })
  status: TodoStatus;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  owner: User | Types.ObjectId;   


  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;


}

export const TodoSchema = SchemaFactory.createForClass(Todo);
