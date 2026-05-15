# 🌱 EcoEATS - La Livraison Éthique & Transparente

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Clean Architecture](https://img.shields.io/badge/Clean-Architecture-blue?style=for-the-badge)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
[![SOLID](https://img.shields.io/badge/SOLID-Principles-green?style=for-the-badge)](https://en.wikipedia.org/wiki/SOLID)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)

**EcoEATS** est une plateforme de livraison de repas nouvelle génération qui place l'éthique, la transparence et la robustesse technique au cœur de son fonctionnement. Conçue avec les principes de **Clean Architecture** et de **Clean Code**, elle garantit une flexibilité totale face aux évolutions technologiques.

---

## 🚀 Vision du Projet

EcoEATS connecte les Clients, les Restaurateurs et les Livreurs tout en assurant une répartition équitable des revenus et une optimisation des trajets pour réduire l'empreinte carbone.

### Points Clés :

- **Transparence** : Calcul des frais basé sur la distance réelle (formule Haversine).
- **Équité** : Zéro commission sur la part du livreur.
- **Robustesse** : Architecture "Plug & Play" permettant de changer de base de données ou de framework backend sans toucher au métier.

---

## 🛠️ Stack Technique

- **Frontend** : Next.js 15+, React, Tailwind CSS.
- **Backend** : Node.js (TypeScript).
- **Frameworks API** : Express & Fastify (interchangeables).
- **Persistance** : PostgreSQL & In-Memory.
- **Architecture** : Clean Architecture, CQRS, Monade Result.

---

## 🏗️ Architecture & Clean Code

Le projet est structuré selon les principes de **Robert C. Martin (Uncle Bob)** pour assurer un découplage maximal.

-   **Domain** : Cœur métier pur (Entités, Logique de résultat, Interfaces de Repository).
-   **Application** : Cas d'utilisation (Use Cases) orchestrant le métier.
-   **Infrastructure** : Implémentations concrètes (Postgres, Memory, Express, Fastify).
-   **Security** : Middleware RBAC (Role-Based Access Control) et JWT.

---

## 📦 Guide des Commandes

### 🚀 Démarrage Ultra-Rapide (Sans Docker / Mode Mémoire)
Idéal pour une démonstration immédiate sans configuration de base de données.
```bash
npm install
npm run dev:memory
```
*Le backend s'initialise automatiquement avec les données de `SeedData.ts`.*

### 🛠️ Mode PostgreSQL (Persistance)
1. Lancer la DB : `docker compose -f docker-compose.dev.yml up -d db`
2. Initialiser les données : `npm run seed`
3. Lancer l'app : `npm run dev:postgres`

### 🏗️ Commandes Spécifiques

| Commande                         | Description                                                |
| :------------------------------- | :--------------------------------------------------------- |
| `npm run dev`                    | Mode standard (Express + Postgres).                        |
| `npm run dev:fastify -w backend` | Lance le Backend avec **Fastify** (preuve du Plug & Play). |
| `npm run lint`                  | Vérifie la qualité du code et les types.                   |

---

## 🔧 Principes de Soutenance (Points Forts)

- **Plug & Play Infrastructure** : Changez de base de données (In-Memory ↔ Postgres) ou de framework web (Express ↔ Fastify) via de simples variables d'environnement.
- **Monade Result** : Gestion d'erreurs fonctionnelle (`Success<T> | Failure`) éliminant les `try/catch` désordonnés dans le métier.
- **DIP (Dependency Inversion)** : Les Use Cases ne connaissent pas Postgres ou Express, ils n'interagissent qu'avec des interfaces.
- **Sécurité RBAC** : Protection granulaire des routes selon le rôle (Client, Restaurateur, Livreur, Admin).

---

## 📜 Comptes de Test (Password: `password123`)

- **Admin** : `admin@ecoeats.fr`
- **Restaurateur** : `contact@gastronomie-bio.fr`
- **Livreur Expert** : `luc.martin@livreur.ecoeats.fr`
- **Client** : `jean.dupont@client.ecoeats.fr`

---

## 📜 Fonctionnalités Validées

- [x] **Client** : Panier intelligent, Calcul frais Haversine, Suivi temps réel.
- [x] **Restaurateur** : Dashboard de préparation, Gestion des stocks, Menus Gourmet.
- [x] **Livreur** : Calcul des gains, Identification client, Gestion de statut.
- [x] **Architecture** : Support Multi-DB et Multi-Framework.

---

## 📄 Licence

Projet pédagogique **Clean Code & Clean Architecture (2026)**.
