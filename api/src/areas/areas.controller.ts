import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { AreaService } from './areas.service';
import { CreateAreaDto } from './dto/create-area.dto';
import { UpdateAreaDto } from './dto/update-area.dto';
import {
  ApiTags,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiInternalServerErrorResponse,
  ApiParam,
  ApiQuery,
  ApiCreatedResponse,
  ApiBody,
} from '@nestjs/swagger';
import { Area } from './schemas/area.schema';

@ApiTags('areas')
@Controller('areas')
export class AreaController {
  constructor(private readonly areaService: AreaService) {}

  //Create an Area
  @ApiCreatedResponse({
    description: 'Created',
    type: Area,
    isArray: false,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: CreateAreaDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  create(@Body() createAreaDto: CreateAreaDto) {
    return this.areaService.create(createAreaDto);
  }

  //Find all Area
  @ApiOkResponse({
    description: 'OK',
    type: Area,
    isArray: true,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiQuery({ name: 'page', type: Number })
  @ApiQuery({ name: 'perPage', type: Number })
  @ApiQuery({ name: 'nQuadro', type: String })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  findAll(@Query() { page, perPage, nQuadro }: PaginationParamsDto) {
    return this.areaService.findAll(page, perPage, nQuadro);
  }

  //Find an Area
  @ApiOkResponse({
    description: 'OK',
    type: Area,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Area',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  findOne(
    @Param('id', ParseObjectIdPipe)
    id: string,
  ) {
    return this.areaService.findOne(id);
  }

  //Update an Area
  @ApiOkResponse({
    description: 'OK',
    type: Area,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Area',
  })
  @ApiBody({
    type: UpdateAreaDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Put(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateAreaDto: UpdateAreaDto,
  ) {
    return this.areaService.update(id, updateAreaDto);
  }

  //Delete an Area
  @ApiOkResponse({
    description: 'OK',
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Area',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.areaService.remove(id);
  }
}
