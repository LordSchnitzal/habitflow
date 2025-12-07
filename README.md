# HabitFlow

HabitFlow ist eine kleine Fullstack-Webanwendung, mit der Nutzer ihre täglichen Gewohnheiten (Habits) tracken und ihre Fortschritte in einfachen Statistiken visualisieren können.

## Tech Stack

- **Frontend:** React + TypeScript
- **Backend:** Node.js + TypeScript (Express)
- **Datenbank:** PostgreSQL
- **Deployment:** Render.com oder Railway
- **Optional:** Docker-Setup für lokale Entwicklung und Deployment

## Kernfeatures (MVP)

- Benutzerregistrierung und Login (JWT-basierte Authentifizierung)
- CRUD für Habits (Anlegen, Anzeigen, Bearbeiten, Löschen)
- Tägliches Abhaken von Habits
- Dashboard mit Übersicht über heutige Habits
- Einfache Statistiken (z. B. aktuelle Streaks und Erfüllungsrate)

## Projektstruktur

```txt
backend/   # Node.js + TypeScript API
frontend/  # React + TypeScript SPA
