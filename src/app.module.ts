import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { IncidentModule } from './incident/incident.module';
import { AlertModule } from './alert/alert.module';

@Module({
  imports: [UserModule, IncidentModule, AlertModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}