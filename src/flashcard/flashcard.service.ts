import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import Groq from 'groq-sdk';
import { questions } from './questions';

import { FlashcardResDto } from './create.flashcard.res.dto';
import { FlashcardReqDto } from './create.flashcard.dto';
import { FlashcardDto } from './flashcard.dto';

@Injectable()
export class FlashcardService {

  userData: FlashcardDto[] = [];

  groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  
  content = `You are a classification AI.
             Your task is to determine the subject of the given question.
             Rules:
             - Output ONLY the subject name
             - Use a single concise subject (e.g., Mathematics, JavaScript, DevOps, Economics)
             - Do NOT include explanations, examples, punctuation, or extra text
             - If multiple subjects apply, choose the most relevant one`.trim();

  async getFlashcards(sid: string, limit: number): Promise<FlashcardDto[]> {
    const data = this.userData.filter((x) => x.student_id === sid);
    if (data.length < 1) {
      throw new NotFoundException(`Subjects with student id ${sid} not found`);
    }
    const limitData = data.slice(0, limit);
    this.shuffleData(limitData);
    return limitData;
  }

  async createFlashcard(
    flashcardDto: FlashcardReqDto,
  ): Promise<FlashcardResDto> {
    try {
      const sub = await this.getSubject(flashcardDto.question);
      const flashCardData = new FlashcardDto();
      flashCardData.answer = flashcardDto.answer;
      flashCardData.question = flashcardDto.question;
      flashCardData.student_id = flashcardDto.student_id;
      flashCardData.subject = sub;
      this.userData.push(flashCardData);
      const data = new FlashcardResDto();
      ((data.message = 'Flashcard added successfully'), (data.subject = sub));
      return data;
    } catch {
      throw new InternalServerErrorException();
    }
  }

  async getSubject(question: string): Promise<string> {
    const res = await this.getQuestionSubject(question);
    return res.choices[0]?.message?.content || '';
  }

  async getQuestionSubject(question: string) {
    return this.groq.chat.completions.create({
      messages: [
        { role: 'system', content: this.content },
        {
          role: 'user',
          content: question,
        },
      ],
      model: 'openai/gpt-oss-20b',
    });
  }

  // Shuffle the subjects
  shuffleData(subjects: FlashcardDto[]): FlashcardDto[] {
    for (let i = subjects.length - 1; i >= 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [subjects[i], subjects[j]] = [subjects[j], subjects[i]];
    }
    return subjects;
  }

  async populateCardData(): Promise<void> {
    await Promise.all(
      questions.map(async (question) => {
        const sub = await this.getSubject(question.question);
        const flashCardData = new FlashcardDto();
        flashCardData.answer = question.answer;
        flashCardData.question = question.question;
        flashCardData.student_id = question.student_id;
        flashCardData.subject = sub;
        this.userData.push(flashCardData);
      }),
    );
  }
}
