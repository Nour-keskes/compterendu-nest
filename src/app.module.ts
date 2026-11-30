import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EtudiantModule } from './etudiant/etudiant.module';
import { CoursModule } from './cours/cours.module';
import { CourModule } from './cour/cour.module';

@Module({
  imports: [

    TypeOrmModule.forRoot({
      type: 'mysql',

      host: 'localhost',
      port: 3306,

      username: 'root',
      password: '',

      database: 'gestion_cours',

      autoLoadEntities: true,

      synchronize: true,
    }),

    EtudiantModule,
    CoursModule,
    CourModule,
  ],
})
export class AppModule {}