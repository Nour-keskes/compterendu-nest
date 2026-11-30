import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { CourService } from './cour.service';
import { CreateCourDto } from './dto/create-cour.dto';

@Controller('cour')
export class CourController {

  constructor(
    private readonly courService: CourService,
  ) {}

  @Post()
  create(@Body() dto: CreateCourDto) {
    return this.courService.create(dto);
  }

  @Get()
  findAll() {
    return this.courService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.courService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Partial<CreateCourDto>,
  ) {
    return this.courService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.courService.remove(id);
  }
}