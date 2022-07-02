import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  Put,
  Request,
  UseGuards,
  NotFoundException,
} from '@nestjs/common';
import { RotesService } from './rotes.service';
import { CreateRoteDto } from './dto/create-rote.dto';
import { UpdateRoteDto } from './dto/update-rote.dto';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { FilterRoteDto } from './dto/filters-rote.dto';
import { CreatePositionDto } from 'src/positions/dto/create-position.dto';
import { AuthGuard } from '@nestjs/passport';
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
import { Rote } from './schema/rote.schema';
import { WeekStatistics } from './dto/statistics.dto';
import { RouteWithPos } from './dto/rote-with-pos.dto';

@ApiTags('routes')
@Controller('rotes')
export class RotesController {
  constructor(private readonly rotesService: RotesService) {}

  // Create a Rote
  @ApiCreatedResponse({
    description: 'Created',
    type: Rote,
    isArray: false,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: CreateRoteDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  create(@Body() createRoteDto: CreateRoteDto, @Request() { user }) {
    return this.rotesService.create(createRoteDto, user);
  }

  //Get all Rotes
  //If you are admin returns all rotes
  //Otherwise, returns only the user rotes
  @ApiOkResponse({
    description: 'OK',
    type: Rote,
    isArray: true,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiQuery({ name: 'page', type: Number })
  @ApiQuery({ name: 'perPage', type: Number })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  findAll(
    @Query() { page, perPage }: PaginationParamsDto,
    @Query() filterRote: FilterRoteDto,
    @Request() { user },
  ) {
    return this.rotesService.findAll(page, perPage, filterRote, user);
  }

  // Route Statistics
  @ApiOkResponse({
    description: 'OK',
    type: WeekStatistics,
    isArray: true,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiQuery({ name: 'page', type: Number })
  @ApiQuery({ name: 'perPage', type: Number })
  @ApiParam({
    name: 'type',
    description: 'Identifier of the statistic',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get('statistics/:type')
  findWeek(
    @Param('type') type: string,
    @Query() { page }: PaginationParamsDto,
  ) {
    switch (type) {
      case 'week':
        return this.rotesService.findWeek(page);
      case 'vehicleType':
        return this.rotesService.findVehicleType(page);
      default:
        throw new NotFoundException();
    }
  }

  //Get an Specific Route
  @ApiOkResponse({
    description: 'OK',
    type: RouteWithPos,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Route',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string, @Request() { user }) {
    return this.rotesService.findOne(id, user);
  }

  //Close an open Route
  @ApiOkResponse({
    description: 'Ok',
    type: Rote,
    isArray: false,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: CreatePositionDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Put(':id/close')
  closeRoute(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() createPositionDto: CreatePositionDto,
    @Body() { pushNotificationToken },
    @Request() { user },
  ) {
    return this.rotesService.closeRoute(
      id,
      createPositionDto,
      user,
      pushNotificationToken,
    );
  }

  //Update a Route
  @ApiOkResponse({
    description: 'OK',
    type: Rote,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Route',
  })
  @ApiBody({
    type: UpdateRoteDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Put(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateRoteDto: UpdateRoteDto,
    @Request() { user },
  ) {
    return this.rotesService.update(id, updateRoteDto, user);
  }

  //Delete a Route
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
    description: 'Unique identifier of the Route',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string, @Request() { user }) {
    return this.rotesService.remove(id, user);
  }
}
