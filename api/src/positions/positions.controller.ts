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
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { AuthGuard } from '@nestjs/passport';

@Controller('positions')
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createPositionDto: CreatePositionDto, @Request() { user }) {
    return this.positionsService.create(createPositionDto, user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll(@Query('rote') rote: string, @Request() { user }) {
    return this.positionsService.findAllPositionsFromOneRote(rote, user);
  }

  /*
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.positionsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePositionDto: UpdatePositionDto,
  ) {
    return this.positionsService.update(+id, updatePositionDto);
  }
  */
}
