import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCoursDto {

  @IsString()
  @IsNotEmpty()
  nom: string;
}