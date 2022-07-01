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
import { AuthGuard } from '@nestjs/passport';

@Controller('vehicleType')
export class VehicleTypeController {
  constructor(private readonly vehicleTypeService: VehicleTypeService) {}

  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  async create(
    @Body() createVehicleTypeDto: CreateVehicleTypeDto,
    @Request() { user },
  ) {
    /*
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      const result = await this.vehicleTypeService.create(createVehicleTypeDto);
      if (result) return result;
      else throw new NotFoundException();
    }
    */
    return this.vehicleTypeService.create(createVehicleTypeDto, user);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  async findAll() {
    return this.vehicleTypeService.findAll();
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  async findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.vehicleTypeService.findOne(id);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Patch(':id')
  async update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateVehicleTypeDto: UpdateVehicleTypeDto,
    @Request() { user },
  ) {
    /*
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      const result = await this.vehicleTypeService.update(
        id,
        updateVehicleTypeDto,
        user,
      );
      if (result) return result;
      else throw new NotFoundException();
    }
    */
    return this.vehicleTypeService.update(id, updateVehicleTypeDto, user);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  async remove(
    @Param('id', ParseObjectIdPipe) id: string,
    @Request() { user },
  ) {
    /*
    if (!user.admin) throw new MethodNotAllowedException();
    else {
      const result = await this.vehicleTypeService.remove(id, user);
      if (result) return result;
      else throw new NotFoundException();
    }
    */
    return this.vehicleTypeService.remove(id, user);
  }
}
