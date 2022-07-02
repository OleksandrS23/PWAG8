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

@Controller('rotes')
export class RotesController {
  constructor(private readonly rotesService: RotesService) {}

  // Create a Rote
  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  create(@Body() createRoteDto: CreateRoteDto, @Request() { user }) {
    return this.rotesService.create(createRoteDto, user);
  }

  //Get all Rotes
  //If you are admin returns all rotes
  //Otherwise, returns only the user rotes
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  findAll(
    @Query() { page, perPage }: PaginationParamsDto,
    @Query() filterRote: FilterRoteDto,
    @Request() { user },
  ) {
    return this.rotesService.findAll(page, perPage, filterRote, user);
  }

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

  @UseGuards(AuthGuard('firebase-jwt'))
  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string, @Request() { user }) {
    return this.rotesService.findOne(id, user);
  }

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

  @UseGuards(AuthGuard('firebase-jwt'))
  @Put(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() updateRoteDto: UpdateRoteDto,
    @Request() { user },
  ) {
    return this.rotesService.update(id, updateRoteDto, user);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string, @Request() { user }) {
    return this.rotesService.remove(id, user);
  }
}
