import { Injectable, signal } from '@angular/core';
import {Session} from '../models/session';

@Injectable( {providedIn: 'root'} )
export class SessionService {
  private readonly _sessions = signal<Session[]>([]);
  readonly sessions = this._sessions.asReadonly();

  creer(nom: string, formateur: string): Session {
    const session: Session = {
      id: crypto.randomUUID(),
      nom,
      formateur,
      creeLe: new Date().toISOString(),
      etat: 'EN_ATTENTE'

    };
    this._sessions.update(liste => [...liste, session]);
    return session;
  }
}
