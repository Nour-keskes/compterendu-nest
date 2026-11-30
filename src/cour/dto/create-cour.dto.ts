import { ApiProperty } from '@nestjs/swagger';

export class CreateCourDto {
  @ApiProperty({ example: '2026-11-30', description: "Date de l'inscription" })
  date: string;

  @ApiProperty({ example: 1, description: "Identifiant de l'étudiant" })
  etudiantId: number;

  @ApiProperty({ example: 1, description: 'Identifiant du cours' })
  coursId: number;
}