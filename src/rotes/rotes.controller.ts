import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Put,
  UseGuards,
} from '@nestjs/common';
import { RotesService } from './rotes.service';
import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { FilterRoteDto } from './dto/filters-rote.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('rotes')
export class RotesController {
  constructor(private readonly rotesService: RotesService) {}

  @Post()
  create(@Body() createRoteDto: CreateRoteDto) {
    return this.rotesService.create(createRoteDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(
    @Query() { page, perPage }: PaginationParamsDto,
    @Query() filterRote: FilterRoteDto,
  ) {
    return this.rotesService.findAll(page, perPage, filterRote);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.rotesService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateRoteDto: UpdateRoteDto,
  ) {
    return this.rotesService.update(id, updateRoteDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.rotesService.remove(id);
  }
}
