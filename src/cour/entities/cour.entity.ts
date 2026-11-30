import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Etudiant } from '../../etudiant/entities/etudiant.entity';
import { Cours } from '../../cours/entities/cours.entity';

@Entity('cour')
export class Cour {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string;

  // Plusieurs inscriptions peuvent appartenir à un étudiant
  @ManyToOne(() => Etudiant, (etudiant) => etudiant.cours, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'etudiant_id' })
  etudiant: Etudiant;

  // Plusieurs inscriptions peuvent concerner le même cours
  @ManyToOne(() => Cours, (cours) => cours.etudiants, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'cours_id' })
  cours: Cours;
}