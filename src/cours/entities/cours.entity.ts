import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';

import { Cour } from '../../cour/entities/cour.entity';

@Entity('cours')
export class Cours {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nom: string;

  // Un cours peut être associé à plusieurs étudiants
  @OneToMany(() => Cour, (cour) => cour.cours)
  etudiants: Cour[];
}