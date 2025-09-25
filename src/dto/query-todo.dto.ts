import { IsString, IsOptional, IsIn, IsNumber} from 'class-validator'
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
    @IsIn(['pending', 'in-progress', 'done'])
    status?: string;
    
}

