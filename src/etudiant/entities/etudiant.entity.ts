import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';

import { Cour } from '../../cour/entities/cour.entity';

@Entity('etudiants')
export class Etudiant {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nom: string;

  @Column()
  prenom: string;

  // Un étudiant peut avoir plusieurs inscriptions
  @OneToMany(() => Cour, (cour) => cour.etudiant)
  cours: Cour[];
}