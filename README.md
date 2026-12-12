# Tashih Tilawah (web)

Application web pour organiser des séances de récitation et de correction du Coran : un formateur ouvre une session, les participants la rejoignent et passent à tour de rôle.

> 🚧 Projet en cours de développement.

## Fonctionnalités prévues (V1)

- [ ] Créer une session
- [ ] Rejoindre une session
- [ ] Voir la file des participants
- [ ] Suivre le statut de chacun

## Limite de la V1

Il n'y a pas encore de serveur : les données sont prévues pour rester dans le navigateur. Il s'agit d'une démo sur un seul appareil.

## Technologies

Angular, TypeScript

## Lancer le projet

```bash
npm install
npm start
```

L'application est disponible sur http://localhost:4200.

## Structure

- `src/app/core` : modèles et services
- `src/app/features` : écrans
- `src/app/shared` : composants réutilisables
