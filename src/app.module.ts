import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FlashcardController } from './flashcard/flashcard.controller';
import { FlashcardService } from './flashcard/flashcard.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [AppController, FlashcardController],
  providers: [AppService, FlashcardService],
})
export class AppModule {}
