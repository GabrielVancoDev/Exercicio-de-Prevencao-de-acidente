import { Injectable } from '@nestjs/common';
import { UserEntity } from './entities/user.entity/user.entity';

@Injectable()
export class UserService {

  private users: UserEntity[] = [];
  private id = 1;
  

  create(user: UserEntity) {
    const newUser: UserEntity = {
      id: this.id++,
      nome: user.nome,
      cpf: user.cpf,
      sexo: user.sexo,
      idade: user.idade,
      nivelRisco: 0,
    };

    this.users.push(newUser);
    return newUser;
  }

  findAll() {
    return this.users;
  }

  findById(id: number) {
    return this.users.find(user => user.id === id);
  }
}