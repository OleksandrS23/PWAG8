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
import {
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { VehicleType } from './schema/vehicleType.schema';

@ApiTags('vehicleType')
@Controller('vehicleType')
export class VehicleTypeController {
  constructor(private readonly vehicleTypeService: VehicleTypeService) {}

  // Create a Vehicle Type
  @ApiCreatedResponse({
    description: 'Created',
    type: VehicleType,
    isArray: false,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: CreateVehicleTypeDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  async create(
    @Body() createVehicleTypeDto: CreateVehicleTypeDto,
    @Request() { user },
  ) {
    return this.vehicleTypeService.create(createVehicleTypeDto, user);
  }

  //Get a Vehicle Types
  @ApiOkResponse({
    description: 'OK',
    type: VehicleType,
    isArray: true,
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  async findAll() {
    return this.vehicleTypeService.findAll();
  }

  //Get a Vehicle Type
  @ApiOkResponse({
    description: 'OK',
    type: VehicleType,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Vehicle Type',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  async findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.vehicleTypeService.findOne(id);
  }

  // Update an Vehicle Type
  @ApiOkResponse({
    description: 'OK',
    type: VehicleType,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier of the Vehicle Type',
  })
  @ApiBody({
    type: CreateVehicleTypeDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Patch(':id')
  async update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateVehicleTypeDto: UpdateVehicleTypeDto,
    @Request() { user },
  ) {
    return this.vehicleTypeService.update(id, updateVehicleTypeDto, user);
  }

  //Delete a Vehicle Type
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
    description: 'Unique identifier of the Vehicle Type',
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  async remove(
    @Param('id', ParseObjectIdPipe) id: string,
    @Request() { user },
  ) {
    return this.vehicleTypeService.remove(id, user);
  }
}
