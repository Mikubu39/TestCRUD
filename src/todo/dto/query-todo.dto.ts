import { IsString, IsOptional,IsNumber, IsEnum} from 'class-validator'
import { TodoStatus } from 'src/common/enum/todo.enums';
export class QueryTodoDto {
    @IsOptional()
    @IsString()
    search?: string

    @IsOptional()
    @IsNumber()
    limit?: number;

    @IsOptional()
    @IsNumber()
    offset?: number;
    
    @IsOptional()
    @IsEnum(TodoStatus)
    status?: TodoStatus;
    
}

