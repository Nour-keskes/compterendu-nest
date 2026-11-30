import { ApiProperty } from '@nestjs/swagger';

export class CreateEtudiantDto {
  @ApiProperty({ example: 'Ahmed', description: 'Nom de l’étudiant' })
  nom: string;

  @ApiProperty({ example: 'Ali', description: 'Prénom de l’étudiant' })
  prenom: string;
}