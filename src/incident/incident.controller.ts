import { Controller, Get, Post, Body } from '@nestjs/common';
import { IncidentService } from './incident.service';
import { IncidentEntity } from './entities/incident.entity/incident.entity';

@Controller('incident')
export class IncidentController {

  constructor(private readonly incidentService: IncidentService) {}

  @Post()
  create(@Body() incident: IncidentEntity) {
    return this.incidentService.create(incident);
  }

  @Get()
  findAll() {
    return this.incidentService.findAll();
  }
}