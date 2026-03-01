import { Injectable, NotFoundException } from '@nestjs/common';
import { IncidentEntity } from './entities/incident.entity/incident.entity';
import { UserService } from '../user/user.service';
import { AlertService } from 'src/alert/alert.service';

@Injectable()
export class IncidentService {

    constructor(private readonly userService: UserService,
    private readonly alertService: AlertService,) {}

  private incidents: IncidentEntity[] = [];
  private id = 1;

create(incident: IncidentEntity) {

const user = this.userService.findById(Number(incident.userId));

  if (!user) {
    throw new NotFoundException('Usuário não encontrado');
  }

  incident.id = this.id++;
  incident.data = new Date();

  // Aumenta risco primeiro
  user.nivelRisco += 1;

  // Depois verifica
  if (user.nivelRisco >= 3) {
    this.alertService.create(
      user.id,
      'Usuário com alto nível de risco',
    );
  }

  this.incidents.push(incident);
  return incident;
}

  findAll() {
    return this.incidents;
  }
}
