import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Cour } from './entities/cour.entity';
import { Etudiant } from '../etudiant/entities/etudiant.entity';
import { Cours } from '../cours/entities/cours.entity';

import { CourController } from './cour.controller';
import { CourService } from './cour.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Cour,
      Etudiant,
      Cours,
    ]),
  ],
  controllers: [CourController],
  providers: [CourService],
  exports: [CourService],
})
export class CourModule {}