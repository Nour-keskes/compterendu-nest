import { IsNotEmpty, IsString } from 'class-validator';

export class CreateEtudiantDto {

  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsString()
  @IsNotEmpty()
  prenom: string;
}