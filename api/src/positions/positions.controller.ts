import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { PositionsService } from './positions.service';
import { CreatePositionDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('positions')
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  @UseGuards(AuthGuard('firebase-jwt'))
  @Post()
  create(@Body() createPositionDto: CreatePositionDto, @Request() { user }) {
    return this.positionsService.create(createPositionDto, user);
  }

  @UseGuards(AuthGuard('firebase-jwt'))
  @Get()
  findAll(@Query('rote') rote: string, @Request() { user }) {
    return this.positionsService.findAllPositionsFromOneRote(rote, user);
  }
}
