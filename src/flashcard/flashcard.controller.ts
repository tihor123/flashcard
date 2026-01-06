import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  Query,
} from '@nestjs/common';
import { FlashcardService } from './flashcard.service';
import { FlashcardReqDto } from './create.flashcard.dto';
import { FlashcardResDto } from './create.flashcard.res.dto';
import { FlashcardDto } from './flashcard.dto';

@Controller()
export class FlashcardController {
  constructor(private readonly flashcardService: FlashcardService) {}

  @Get('/get-subject')
  async getFlashcards(
    @Query('student_id') sid: string,
    @Query('limit') limit: number,
  ): Promise<FlashcardDto[]> {
    if (!sid) {
      throw new BadRequestException('student_id query is required');
    }
    if (!limit) {
      throw new BadRequestException('limit query is required');
    }
    return this.flashcardService.getFlashcards(sid, limit);
  }

  @Post('/flashcard')
  async createFlashcard(
    @Body() flashcardDto: FlashcardReqDto,
  ): Promise<FlashcardResDto> {
    return this.flashcardService.createFlashcard(flashcardDto);
  }

  @Get('/populate')
  async populateData() {
    this.flashcardService.populateCardData();
  }
}
