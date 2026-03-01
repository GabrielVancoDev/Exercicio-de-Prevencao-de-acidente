export class IncidentEntity {
  id: number;
  tipo: string; // ex: excesso_velocidade
  gravidade: string; // baixa, media, alta
  descricao: string;
  data: Date;
  userId: number; // relacionamento com usuário
}