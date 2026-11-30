import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Etudiant } from './entities/etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';

@Injectable()
export class EtudiantService {

  constructor(
    @InjectRepository(Etudiant)
    private etudiantRepository: Repository<Etudiant>,
  ) {}

  // Ajouter un étudiant
  async create(dto: CreateEtudiantDto) {
    const etudiant = this.etudiantRepository.create(dto);
    return this.etudiantRepository.save(etudiant);
  }

  // Afficher tous les étudiants
  findAll() {
    return this.etudiantRepository.find({
      relations: { cours: { cours: true } },
    });
  }

  // Chercher un étudiant par ID
  async findOne(id: number) {
    const etudiant = await this.etudiantRepository.findOne({
      where: { id },
      relations: { cours: { cours: true } },
    });

    if (!etudiant) {
      throw new NotFoundException('Etudiant introuvable');
    }

    return etudiant;
  }

  // Modifier un étudiant
  async update(id: number, dto: Partial<CreateEtudiantDto>) {
    const etudiant = await this.findOne(id);

    Object.assign(etudiant, dto);

    return this.etudiantRepository.save(etudiant);
  }

  // Supprimer un étudiant
  async remove(id: number) {
    const etudiant = await this.findOne(id);

    return this.etudiantRepository.remove(etudiant);
  }
}