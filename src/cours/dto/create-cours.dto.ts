import { ApiProperty } from '@nestjs/swagger';

export class CreateCoursDto {
  @ApiProperty({ example: 'NestJS', description: 'Nom du cours' })
  nom: string;
}