import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cours } from './entities/cours.entity';
import { CreateCoursDto } from './dto/create-cours.dto';

@Injectable()
export class CoursService {

  constructor(
    @InjectRepository(Cours)
    private coursRepository: Repository<Cours>,
  ) {}

  // Ajouter un cours
  async create(dto: CreateCoursDto) {
    const cours = this.coursRepository.create(dto);
    return this.coursRepository.save(cours);
  }

  // Afficher tous les cours
  findAll() {
    return this.coursRepository.find({
      relations: { etudiants: { etudiant: true } },
    });
  }

  // Chercher un cours par ID
  async findOne(id: number) {
    const cours = await this.coursRepository.findOne({
      where: { id },
      relations: { etudiants: { etudiant: true } },
    });

    if (!cours) {
      throw new NotFoundException('Cours introuvable');
    }

    return cours;
  }

  // Modifier un cours
  async update(id: number, dto: Partial<CreateCoursDto>) {
    const cours = await this.findOne(id);

    Object.assign(cours, dto);

    return this.coursRepository.save(cours);
  }

  // Supprimer un cours
  async remove(id: number) {
    const cours = await this.findOne(id);

    return this.coursRepository.remove(cours);
  }
}