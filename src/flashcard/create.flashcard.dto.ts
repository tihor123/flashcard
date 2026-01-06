import { IsNotEmpty } from 'class-validator';

export class FlashcardReqDto {
  @IsNotEmpty()
  student_id: string;
  @IsNotEmpty()
  question: string;
  @IsNotEmpty()
  answer: string;
}
