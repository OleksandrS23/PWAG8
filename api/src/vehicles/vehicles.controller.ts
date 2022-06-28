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
  MethodNotAllowedException,
  NotFoundException,
} from '@nestjs/common';
import { VehiclesService } from './vehicles.service';
import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { DistanceFilterParamsDto } from './dto/distance-filter-params.dto';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { SocketService } from 'src/websocket/socket.service';

@Controller('vehicles')
export class VehiclesController {
  constructor(
    private readonly vehicleService: VehiclesService,
    private readonly socket: SocketService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Body() createVehicleDto: CreateVehiclesDto,
    @Request() { user },
  ) {
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      this.socket.socket.emit('newVehicle', createVehicleDto.lastPosition);
      return this.vehicleService.create(createVehicleDto);
    }
  }

  @UseGuards(JwtAuthGuard)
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

  //@UseGuards(JwtAuthGuard)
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

  @UseGuards(JwtAuthGuard)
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

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id', ParseObjectIdPipe) id: string) {
    const result = await this.vehicleService.findOne(id);
    if (result) return result;
    else throw new NotFoundException();
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateVehicleDto: UpdateVehiclesDto,
    @Request() { user },
  ) {
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      updateVehicleDto.utilizadorReserva = user.id;
      const result = await this.vehicleService.update(id, updateVehicleDto);
      if (result) return result;
      else throw new NotFoundException();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(
    @Param('id', ParseObjectIdPipe) id: string,
    @Request() { user },
  ) {
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      const result = await this.vehicleService.remove(id);
      if (result) return result;
      else throw new NotFoundException();
    }
  }
}
