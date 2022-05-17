import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { RotesService } from './rotes.service';
import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';

@Controller('rotes')
export class RotesController {
  constructor(private readonly rotesService: RotesService) {}

  @Post()
  create(@Body() createRoteDto: CreateRoteDto) {
    return this.rotesService.create(createRoteDto);
  }

  @Get()
  findAll() {
    return this.rotesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rotesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRoteDto: UpdateRoteDto) {
    return this.rotesService.update(+id, updateRoteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rotesService.remove(+id);
  }
}
