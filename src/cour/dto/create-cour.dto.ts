import { IsDateString, IsInt } from 'class-validator';

export class CreateCourDto {

  @IsDateString()
  date: string;

  @IsInt()
  etudiantId: number;

  @IsInt()
  coursId: number;
}