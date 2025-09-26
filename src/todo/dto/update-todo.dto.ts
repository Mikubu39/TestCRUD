import { IsString, IsOptional, IsEnum} from 'class-validator'
import { TodoStatus } from 'src/common/enum/todo.enums';
export class UpdateTodoDto {
    @IsOptional()
    @IsString()
    title?: string

    @IsOptional()
    @IsString()
    content?: string;
    
    @IsOptional()
    @IsEnum(TodoStatus)
    status?: TodoStatus;
}

