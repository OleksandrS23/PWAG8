import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { PositionsService } from './positions.service';
import { CreatePositionDto } from './dto/create-position.dto';
import { AuthGuard } from '@nestjs/passport';
import { Rote } from 'src/rotes/schema/rote.schema';
import {
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiQuery,
  ApiTags,
  ApiCreatedResponse,
  ApiBody,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import { LocationsRoteDTO } from './dto/location.dto';

@ApiTags('positions')
@Controller('positions')
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  // Create Position
  @ApiCreatedResponse({
    description: 'Created',
    type: Rote,
    isArray: false,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiBody({
    type: CreatePositionDto,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  create(@Body() createPositionDto: CreatePositionDto, @Request() { user }) {
    return this.positionsService.create(createPositionDto, user);
  }

  // Get positions of a Route
  @ApiOkResponse({
    description: 'OK',
    type: LocationsRoteDTO,
    isArray: false,
  })
  @ApiNotFoundResponse({
    description: 'Not Found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
  })
  @ApiQuery({
    name: 'rote',
    description: 'Unique identifier of the Route',
    type: String,
  })
  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  findAll(@Query('rote') rote: string, @Request() { user }) {
    return this.positionsService.findAllPositionsFromOneRote(rote, user);
  }
}
