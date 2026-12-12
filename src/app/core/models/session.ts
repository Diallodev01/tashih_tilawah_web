export type Etat = 'EN_ATTENTE' | 'EN_COURS' | 'TERMINE'

export interface Session {
  id: string;
  nom: string;
  formateur: string;
  creeLe: string;
  etat: Etat;
}
