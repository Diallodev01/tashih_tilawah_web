
export type Genre = 'HOMME' | 'FEMME' ;
export type StatutParticipant = 'EN_ATTENTE' | 'EN_RECITATION' | 'CORRIGE';

export interface Participant {
  id: string;
  sessionId: string;
  nom: string;
  genre: Genre;
  statut: StatutParticipant;
  inscritLe: string
}
