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
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { AreaService } from './areas.service';
import { CreateAreaDto } from './dto/create-area.dto';
import { UpdateAreaDto } from './dto/update-area.dto';

@Controller('areas')
export class AreaController {
  constructor(private readonly areaService: AreaService) {}

  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  create(@Body() createAreaDto: CreateAreaDto) {
    return this.areaService.create(createAreaDto);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  findAll(@Query() { page, perPage, nQuadro }: PaginationParamsDto) {
    return this.areaService.findAll(page, perPage, nQuadro);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.areaService.findOne(id);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Put(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateAreaDto: UpdateAreaDto,
  ) {
    return this.areaService.update(id, updateAreaDto);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.areaService.remove(id);
  }
}
