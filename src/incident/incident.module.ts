import { Module } from '@nestjs/common';
import { IncidentController } from './incident.controller';
import { IncidentService } from './incident.service';
import { UserModule} from '../user/user.module';
import { AlertModule } from 'src/alert/alert.module';

@Module({
  imports: [UserModule, AlertModule],
  controllers: [IncidentController],
  providers: [IncidentService]
})
export class IncidentModule {}
