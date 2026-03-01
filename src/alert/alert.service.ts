import { Injectable } from '@nestjs/common';
import { AlertEntity } from './entities/alert.entity/alert.entity';

@Injectable()
export class AlertService {
    private alerts: AlertEntity[] = []
    private id = 1;

    create(userId: number, message: string){
        const alert: AlertEntity = {
            id: this.id++,
            userId,
            message,
            createdAt: new Date()
        }

        this.alerts.push(alert);
        return alert;
    }

    findAll(){
        return this.alerts;
    }
}
