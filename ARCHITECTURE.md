# Architecture et Fonctionnalités de l'Application SousseB Insights

Ce document décrit l'architecture technique, la structure des fichiers et les fonctionnalités principales de l'application de monitoring "SousseB Insights".

## 1. Vue d'ensemble

L'application est une interface web moderne conçue pour les opérateurs de la centrale électrique de Sousse B. Elle offre un tableau de bord pour la surveillance en temps réel, des actions rapides, des vues techniques détaillées (synoptiques, procédures, équipements) et un mode d'urgence avancé qui utilise l'intelligence artificielle pour aider à diagnostiquer et à résoudre les problèmes critiques.

## 2. Pile Technologique (Tech Stack)

*   **Framework Frontend:** Next.js (avec App Router)
*   **Langage:** TypeScript
*   **Bibliothèque UI:** React
*   **Composants UI:** ShadCN UI
*   **Styling:** Tailwind CSS
*   **Intelligence Artificielle:** Genkit (avec les modèles Google AI/Gemini)
*   **Déploiement:** Firebase App Hosting

## 3. Structure des Fichiers

L'organisation du projet est la suivante :

```
.
├── public/                           # Fichiers statiques (images des synoptiques, etc.)
│   ├── synoptic.png
│   └── ...
│
├── src/
│   ├── app/
│   │   ├── (pages)/                  # Contient les routes de l'application
│   │   │   ├── page.tsx              # Page principale (Tableau de bord)
│   │   │   ├── emergency/
│   │   │   │   ├── page.tsx
│   │   │   │   └── emergency-client-page.tsx
│   │   │   ├── equipment/
│   │   │   │   └── page.tsx          # Page du référentiel équipements
│   │   │   ├── procedures/
│   │   │   │   └── page.tsx          # Page des procédures
│   │   │   └── synoptics/
│   │   │       └── page.tsx          # Page des vues synoptiques
│   │   │
│   │   ├── layout.tsx                # Layout racine de l'application
│   │   └── globals.css               # Styles globaux et thème
│   │
│   ├── components/
│   │   ├── ui/                       # Composants de base de ShadCN
│   │   ├── assistant/
│   │   │   └── response.tsx
│   │   ├── dashboard/
│   │   │   ├── actions-card.tsx      # Carte d'action rapide (analyse photo)
│   │   │   ├── cards.tsx             # Cartes (État du système, Activité)
│   │   │   ├── command-bar.tsx
│   │   │   ├── hmi-view.tsx          # Vue synoptique principale
│   │   │   └── photo-analysis-dialog.tsx
│   │   └── layout/
│   │       └── dashboard-layout.tsx  # Structure de la page avec barre latérale
│   │
│   ├── ai/                           # Logique d'Intelligence Artificielle
│   │   ├── flows/
│   │   │   ├── ...
│   │   ├── genkit.ts
│   │   └── dev.ts
│   │
│   ├── lib/
│   │   ├── data.ts                   # Chargement des données statiques
│   │   └── ...
│   │
│   ├── hooks/
│   │   └── ...
│   │
│   └── master-data/                  # Données brutes de la centrale (JSON)
│       ├── manifest.json
│       ├── zones/
│       │   ├── A0.json
│       │   ├── B0.json
│       │   └── ...
│       ├── equipment/
│       │   ├── TG.json
│       │   └── ...
│       ├── alarms/
│       │   ├── critical.json
│       │   └── process.json
│       ├── procedures/
│       │   ├── startup.json
│       │   └── ...
│       └── divers/
│           ├── Groupes.json
│           └── ...
│
├── package.json
└── ...
```

## 4. Fonctionnalités Clés

### a. Tableau de Bord (src/app/page.tsx)

*   **Rôle:** Fournir une vue d'ensemble centralisée de l'état de la centrale.
*   **Fonctionnalités:**
    *   **Vue Synoptique Principale:** Affiche une image d'ensemble de la centrale (`synoptic.png`).
    *   **État du système:** Affiche le statut (Opérationnel, Maintenance, Hors Ligne) des équipements critiques.
    *   **Activité Récente:** Liste les derniers événements (alarmes, maintenances) avec des indicateurs de criticité visuels.
    *   **Actions Rapides:** Une carte interactive (`ActionsCard`) permet de lancer rapidement une analyse de photo via l'IA.
    *   **Barre de Commande:** Une interface de type chat pour poser des questions en langage naturel à l'IA.

### b. Mode Urgence (src/app/emergency/)

*   **Rôle:** Offrir une interface dédiée et optimisée pour la gestion des incidents critiques.
*   **Fonctionnalités:**
    *   **Analyse d'Alarme HMI:** L'opérateur peut prendre une photo d'un écran HMI. Le flow `hmi-screen-alarm-explanation.ts` analyse l'image, identifie le code de l'alarme, et fournit une explication ainsi qu'une procédure de remédiation.
    *   **Signalement de Trip Vocal/Texte:** L'opérateur décrit une alarme. Le flow `emergency-trip-voice-response.ts` traite cette description pour identifier l'équipement concerné et retourne les étapes de la procédure à suivre.

### c. Analyse Contextuelle de Photo (src/components/dashboard/photo-analysis-dialog.tsx)

*   **Rôle:** Permettre une investigation assistée par IA sur n'importe quel équipement.
*   **Fonctionnalités:** Déclenchée depuis le tableau de bord, cette pop-up permet à l'opérateur de télécharger une photo et de poser une question. Le flow `contextual-photo-analysis.ts` identifie l'équipement et répond à la question.

### d. Référentiel Équipements (src/app/equipment/page.tsx)

*   **Rôle:** Permettre de naviguer dans la hiérarchie des zones et des systèmes de la centrale.
*   **Fonctionnalités:**
    *   Présente les zones (`A0`, `B0`, `B1`, etc.) sous forme d'accordéons.
    *   Au clic, affiche la liste des systèmes et sous-systèmes contenus dans chaque zone.
    *   Charge les données depuis les fichiers JSON dans `src/master-data/zones/`.

### e. Procédures Opérationnelles (src/app/procedures/page.tsx)

*   **Rôle:** Fournir un accès centralisé et interactif aux procédures standard et d'urgence.
*   **Fonctionnalités:**
    *   Affiche une liste de procédures (ex: "Démarrage Chaudière") extraites des fichiers dans `src/master-data/procedures/`.
    *   Chaque procédure peut être dépliée pour révéler ses étapes.
    *   Les étapes sont structurées (groupes, vérifications) et affichent des blocs d'alerte contextuels pour les dangers associés.

### f. Vues Synoptiques (src/app/synoptics/page.tsx)

*   **Rôle:** Visualiser les schémas des circuits de la centrale et lister les équipements (organes) qui y sont rattachés.
*   **Fonctionnalités:**
    *   Organise les schémas par grands groupes fonctionnels (ex: "TURBINE GAZ 1").
    *   Pour chaque circuit, affiche côte à côte le schéma graphique (image du dossier `public`) et la liste des organes du circuit, chargée depuis les dossiers `master-data`.

### g. Intelligence Artificielle avec Genkit (src/ai/flows/)

Le cœur intelligent de l'application repose sur trois "flows" Genkit principaux :

1.  **`hmi-screen-alarm-explanation`**:
    *   **Entrée:** Une photo d'un écran HMI.
    *   **Processus:** Utilise un outil (`detectAlarm`) pour extraire le code de l'alarme de l'image, puis interroge le modèle LLM pour obtenir des détails et des procédures.
    *   **Sortie:** ID de l'alarme, explication, procédure, et texte pour la synthèse vocale.

2.  **`emergency-trip-voice-response`**:
    *   **Entrée:** Une transcription textuelle de la description d'une alarme.
    *   **Processus:** Le LLM analyse le texte pour extraire l'ID de l'alarme et de l'équipement, puis génère une réponse structurée avec les étapes de remédiation.
    *   **Sortie:** Texte de réponse, étapes de la procédure, ID de l'équipement/alarme.

3.  **`contextual-photo-analysis`**:
    *   **Entrée:** Une photo et une question textuelle.
    *   **Processus:** Le modèle LLM analyse l'image et le texte simultanément (multimodal) pour identifier l'objet et répondre à la question de manière contextuelle.
    *   **Sortie:** ID de l'équipement identifié et réponse à la question.
