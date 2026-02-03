# Architecture et Fonctionnalités de l'Application SousseB Insights

Ce document décrit l'architecture technique, la structure des fichiers et les fonctionnalités principales de l'application de monitoring "SousseB Insights".

## 1. Vue d'ensemble

L'application est une interface web moderne conçue pour les opérateurs de la centrale électrique de Sousse B. Elle offre un tableau de bord pour la surveillance en temps réel, des actions rapides, et un mode d'urgence avancé qui utilise l'intelligence artificielle pour aider à diagnostiquer et à résoudre les problèmes critiques.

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
├── src/
│   ├── app/
│   │   ├── (pages)/                  # Contient les routes de l'application
│   │   │   ├── page.tsx              # Page principale (Tableau de bord)
│   │   │   ├── emergency/
│   │   │   │   ├── page.tsx          # Page du mode Urgence
│   │   │   │   └── emergency-client-page.tsx # Logique client pour le mode urgence
│   │   │
│   │   ├── layout.tsx                # Layout racine de l'application
│   │   └── globals.css               # Styles globaux et variables de thème Tailwind/ShadCN
│   │
│   ├── components/
│   │   ├── ui/                       # Composants de base de ShadCN (Button, Card, etc.)
│   │   ├── assistant/
│   │   │   └── response.tsx          # Affiche les réponses formatées de l'IA
│   │   ├── dashboard/
│   │   │   ├── cards.tsx             # Cartes du tableau de bord (État du système, Activité)
│   │   │   ├── command-bar.tsx       # Barre de commande pour interroger l'IA
│   │   │   └── photo-analysis-dialog.tsx # Pop-up pour l'analyse de photo
│   │   └── layout/
│   │       └── dashboard-layout.tsx  # Structure de la page avec barre latérale
│   │
│   ├── ai/
│   │   ├── flows/                    # Contient les logiques d'IA (Genkit Flows)
│   │   │   ├── contextual-photo-analysis.ts
│   │   │   ├── emergency-trip-voice-response.ts
│   │   │   └── hmi-screen-alarm-explanation.ts
│   │   ├── genkit.ts                 # Configuration et initialisation de Genkit
│   │   └── dev.ts                    # Fichier pour le développement local des flows
│   │
│   ├── lib/
│   │   ├── data.ts                   # Données statiques (ex: activités récentes)
│   │   ├── placeholder-images.ts     # Gestion des images de substitution
│   │   └── utils.ts                  # Fonctions utilitaires (ex: `cn` pour les classes CSS)
│   │
│   └── hooks/
│       ├── use-mobile.tsx            # Hook pour détecter si l'appareil est mobile
│       └── use-toast.ts              # Hook pour afficher des notifications (toasts)
│
├── package.json                      # Dépendances et scripts du projet
├── tailwind.config.ts                # Configuration de Tailwind CSS
└── next.config.ts                    # Configuration de Next.js
```

## 4. Fonctionnalités Clés

### a. Tableau de Bord (src/app/page.tsx)

*   **Rôle:** Fournir une vue d'ensemble centralisée de l'état de la centrale.
*   **Fonctionnalités:**
    *   **État du système:** Affiche le statut (Opérationnel, Maintenance, Hors Ligne) des équipements critiques.
    *   **Activité Récente:** Liste les derniers événements (alarmes, maintenances).
    *   **Actions Rapides:** Raccourcis pour des actions courantes comme "Analyser une Photo" ou "Signaler un Trip".
    *   **Barre de Commande:** Une interface de type chat pour poser des questions en langage naturel à l'IA.

### b. Mode Urgence (src/app/emergency/)

*   **Rôle:** Offrir une interface dédiée et optimisée pour la gestion des incidents critiques.
*   **Fonctionnalités:**
    *   **Analyse d'Alarme HMI:** L'opérateur peut prendre une photo d'un écran HMI. Le flow `hmi-screen-alarm-explanation.ts` analyse l'image, identifie le code de l'alarme, et fournit une explication ainsi qu'une procédure de remédiation.
    *   **Signalement de Trip Vocal/Texte:** L'opérateur décrit une alarme. Le flow `emergency-trip-voice-response.ts` traite cette description pour identifier l'équipement concerné et retourne les étapes de la procédure à suivre.

### c. Analyse Contextuelle de Photo (src/components/dashboard/photo-analysis-dialog.tsx)

*   **Rôle:** Permettre une investigation assistée par IA sur n'importe quel équipement.
*   **Fonctionnalités:** L'opérateur télécharge une photo d'un équipement et pose une question. Le flow `contextual-photo-analysis.ts` identifie l'équipement sur la photo et répond à la question en se basant sur ses connaissances.

### d. Intelligence Artificielle avec Genkit (src/ai/flows/)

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
