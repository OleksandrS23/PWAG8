import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
  NotFoundException,
} from '@nestjs/common';
import { VehiclesService } from './vehicles.service';
import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { DistanceFilterParamsDto } from './dto/distance-filter-params.dto';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { AuthGuard } from '@nestjs/passport';
import { SocketService } from 'src/websocket/socket.service';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { Vehicle } from './schema/vehicles.schema';
import {
  VehicleStatistics,
  WeekStatistics,
} from 'src/rotes/dto/statistics.dto';

@ApiTags('vehicles')
@Controller('vehicles')
export class VehiclesController {
  constructor(
    private readonly vehicleService: VehiclesService,
    private readonly socket: SocketService,
  ) {}

  //Create a Vehicle
  @ApiCreatedResponse({
    description: 'Created',
    type: Vehicle,
    isArray: false,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: CreateVehiclesDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  async create(
    @Body() createVehicleDto: CreateVehiclesDto,
    @Request() { user },
  ) {
    return this.vehicleService.create(createVehicleDto, user);
  }

  // Get All Vehicles
  @ApiOkResponse({
    description: 'OK',
    type: Vehicle,
    isArray: true,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiQuery({ name: 'page', type: Number })
  @ApiQuery({ name: 'perPage', type: Number })
  @ApiQuery({ name: 'nQuadro', type: String })
  @ApiQuery({ name: 'latitude', type: Number })
  @ApiQuery({ name: 'longitude', type: Number })
  @ApiQuery({ name: 'maxDistance', type: Number })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  async findAll(
    @Query() { page, perPage, nQuadro }: PaginationParamsDto,
    @Query() { latitude, longitude, maxDistance }: DistanceFilterParamsDto,
  ) {
    return this.vehicleService.findAll(
      page,
      perPage,
      latitude || null,
      longitude || null,
      maxDistance || null,
      nQuadro || null,
    );
  }

  //Get Vehicles per Area
  @ApiOkResponse({
    description: 'OK',
    type: Vehicle,
    isArray: true,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiQuery({ name: 'latitude', type: Number })
  @ApiQuery({ name: 'longitude', type: Number })
  @ApiQuery({ name: 'maxDistance', type: Number })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get('range')
  async getVehiclesPerArea(
    @Query() { latitude, longitude, maxDistance }: DistanceFilterParamsDto,
  ) {
    return this.vehicleService.getVehiclesPerRange(
      latitude,
      longitude,
      maxDistance,
    );
  }

  //Vehicle Statistics
  @ApiOkResponse({
    description: 'OK',
    type: VehicleStatistics,
    isArray: true,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'type',
    description: 'Identifier of the statistic',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get('statistics/:type')
  findWeek(@Param('type') type: string) {
    switch (type) {
      case 'vehicleType':
        return this.vehicleService.findVehicleType();
      case 'status':
        return this.vehicleService.findVehicleStatus();
      default:
        throw new NotFoundException();
    }
  }

  //Get a Vehicle
  @ApiOkResponse({
    description: 'OK',
    type: Vehicle,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Vehicle',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  async findOne(@Param('id', ParseObjectIdPipe) id: string) {
    const result = await this.vehicleService.findOne(id);
    if (result) return result;
    else throw new NotFoundException();
  }

  //Update a Vehicle
  @ApiOkResponse({
    description: 'OK',
    type: Vehicle,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Vehicle',
  })
  @ApiBody({
    type: UpdateVehiclesDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Patch(':id')
  async update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateVehicleDto: UpdateVehiclesDto,
    @Request() { user },
  ) {
    return this.vehicleService.update(id, updateVehicleDto, user);
  }

  //Delete a Vehicle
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
    description: 'Unique identifier of the Vehicle',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  async remove(
    @Param('id', ParseObjectIdPipe) id: string,
    @Request() { user },
  ) {
    return this.vehicleService.remove(id, user);
  }
}
