import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  MethodNotAllowedException,
  NotFoundException,
} from '@nestjs/common';
import { VehicleTypeService } from './vehicleType.service';
import { CreateVehicleTypeDto } from './dto/create-vehicleType.dto';
import { UpdateVehicleTypeDto } from './dto/update-vehicleType.dto';
import { ParseObjectIdPipe } from 'src/utils/parse-object-id.pipe';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('vehicleType')
export class VehicleTypeController {
  constructor(private readonly vehicleTypeService: VehicleTypeService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Body() createVehicleTypeDto: CreateVehicleTypeDto,
    @Request() { user },
  ) {
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      const result = await this.vehicleTypeService.create(createVehicleTypeDto);
      if (result) return result;
      else throw new NotFoundException();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async findAll() {
    return this.vehicleTypeService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.vehicleTypeService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateVehicleTypeDto: UpdateVehicleTypeDto,
    @Request() { user },
  ) {
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      const result = await this.vehicleTypeService.update(
        id,
        updateVehicleTypeDto,
      );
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
      const result = await this.vehicleTypeService.remove(id);
      if (result) return result;
      else throw new NotFoundException();
    }
  }
}
