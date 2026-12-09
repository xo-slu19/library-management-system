
import { IsDateString, IsInt, Min } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  @Min(1)
  bookId: number;

  @IsDateString()
  dueDate: string;
}
