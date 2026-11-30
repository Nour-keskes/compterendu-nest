import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cour } from './entities/cour.entity';
import { Etudiant } from '../etudiant/entities/etudiant.entity';
import { Cours } from '../cours/entities/cours.entity';

import { CreateCourDto } from './dto/create-cour.dto';

@Injectable()
export class CourService {

  constructor(
    @InjectRepository(Cour)
    private courRepository: Repository<Cour>,

    @InjectRepository(Etudiant)
    private etudiantRepository: Repository<Etudiant>,

    @InjectRepository(Cours)
    private coursRepository: Repository<Cours>,
  ) {}

  // Créer une inscription
  async create(dto: CreateCourDto) {

    // Vérifier si l'étudiant existe
    const etudiant = await this.etudiantRepository.findOneBy({
      id: dto.etudiantId,
    });

    if (!etudiant) {
      throw new NotFoundException('Etudiant introuvable');
    }

    // Vérifier si le cours existe
    const cours = await this.coursRepository.findOneBy({
      id: dto.coursId,
    });

    if (!cours) {
      throw new NotFoundException('Cours introuvable');
    }

    // Créer l'inscription avec les deux relations
    const cour = this.courRepository.create({
      date: dto.date,
      etudiant,
      cours,
    });

    return this.courRepository.save(cour);
  }

  // Afficher toutes les inscriptions
  findAll() {
    return this.courRepository.find({
      relations: {
        etudiant: true,
        cours: true,
      },
    });
  }

  // Chercher une inscription par ID
  async findOne(id: number) {

    const cour = await this.courRepository.findOne({
      where: { id },
      relations: {
        etudiant: true,
        cours: true,
      },
    });

    if (!cour) {
      throw new NotFoundException('Inscription introuvable');
    }

    return cour;
  }

  // Modifier une inscription
  async update(id: number, dto: Partial<CreateCourDto>) {

    const cour = await this.findOne(id);

    if (dto.etudiantId !== undefined) {
      const etudiant = await this.etudiantRepository.findOneBy({
        id: dto.etudiantId,
      });

      if (!etudiant) {
        throw new NotFoundException('Etudiant introuvable');
      }

      cour.etudiant = etudiant;
    }

    if (dto.coursId !== undefined) {
      const cours = await this.coursRepository.findOneBy({
        id: dto.coursId,
      });

      if (!cours) {
        throw new NotFoundException('Cours introuvable');
      }

      cour.cours = cours;
    }

    if (dto.date !== undefined) {
      cour.date = dto.date;
    }

    return this.courRepository.save(cour);
  }

  // Supprimer une inscription
  async remove(id: number) {

    const cour = await this.findOne(id);

    return this.courRepository.remove(cour);
  }
}