import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { VehiclesService } from './vehicles.service';
import { CreateVehiclesDto } from './dto/create-vehicles.dto';
import { UpdateVehiclesDto } from './dto/update-vehicles.dto';
import { DistanceFilterParamsDto } from './dto/distance-filter-params.dto';
import { PaginationParamsDto } from 'src/utils/pagination/pagination-params.dto';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';

@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly vehicleService: VehiclesService) {}

  @Post()
  async create(@Body() createVehicleDto: CreateVehiclesDto) {
    return this.vehicleService.create(createVehicleDto);
  }

  @Get()
  async findAll(
    @Query() { page, perPage }: PaginationParamsDto,
    @Query() { latitude, longitude, maxDistance }: DistanceFilterParamsDto,
  ) {
    return this.vehicleService.findAll(
      page,
      perPage,
      latitude,
      longitude,
      maxDistance,
    );
  }

  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.vehicleService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id', ParseObjectIdPipe) id: string, @Body() updateVehicleDto: UpdateVehiclesDto) {
    return this.vehicleService.update(id, updateVehicleDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.vehicleService.remove(id);
  }
}
