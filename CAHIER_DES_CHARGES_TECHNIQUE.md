# Cahier des charges technique — BENIN LABOR INSIGHTS

**Version :** 0.2 — 21 décembre 2026  
**Projet parent :** BENIN DATA INSIGHTS  
**Porteur :** Hésèd Cakpovi  
**Nature :** prototype indépendant de portfolio, non officiel.

## 1. Objectif

Construire un observatoire interactif du marché du travail au Bénin afin de démontrer les compétences en collecte documentaire, préparation, contrôle, analyse et visualisation de données. Le produit doit distinguer les estimations internationales récentes des enquêtes nationales plus anciennes.

## 2. Périmètre

- Vue d'ensemble : indicateurs nationaux 2025 et évolution annuelle de l'emploi.
- Jeunes & genre : chômage par groupe d'âge et sexe, variation des effectifs en emploi.
- Secteurs : agriculture, industrie, services et structure sectorielle.
- Territoires : comparaison départementale sur la base ERI-ESI 2018.
- Sources & méthode : provenance, couverture, définitions, limites et règles qualité.
- Export CSV du tableau départemental.

## 3. Sources et statut statistique

| Source | Période | Type | Usage |
|---|---|---|---|
| CAPPR / WDI / estimations BIT | 2015–2025 | Synthèse secondaire et estimations modélisées | Tendances nationales récentes |
| INStaD / ERI-ESI | 2018 | Enquête nationale | Comparaisons départementales et sous-utilisation du travail |
| INSAE / Banque mondiale / EHCVM | 2021–2022 | Microdonnées anonymisées d'enquête | Prochain traitement statistique pondéré |
| INStaD / RGE3 | 2023 | Recensement des unités économiques | Contexte du tissu productif, pas mesure directe de l'emploi |

## 4. Règles de gouvernance

1. Chaque indicateur conserve source, période, unité, couverture et méthode.
2. Les estimations modélisées ne sont jamais qualifiées de recensement ou de comptage administratif.
3. Les résultats ERI-ESI 2018 ne sont jamais présentés comme la situation actuelle.
4. Les microdonnées EHCVM ne sont pas agrégées sans pondérations et prise en compte du plan de sondage.
5. Les valeurs lues approximativement sur un graphique sont identifiées comme telles.
6. Le chômage est interprété avec les indicateurs de sous-emploi et de sous-utilisation.
7. Aucun micro-enregistrement nominatif ni donnée personnelle n'est intégré au prototype.

## 5. Architecture

- Frontend : React + Vite.
- Visualisation : Recharts.
- Icônes : Lucide React.
- Données de démonstration documentées : JSON/JS dans `src/data/`.
- Traitements ultérieurs : Python + Pandas, puis API FastAPI si nécessaire.
- Déploiement cible : GitHub + Vercel.

## 6. Critères d'acceptation V0.2

- Navigation fonctionnelle entre les cinq modules.
- Indicateurs nationaux 2025 clairement étiquetés comme estimations modélisées / synthèse secondaire.
- Indicateurs territoriaux explicitement datés de 2018.
- Graphiques et tableaux interactifs et lisibles sur mobile.
- Export CSV du tableau territorial.
- Sources consultables et limites méthodologiques visibles.
- Build de production sans erreur.

## 7. Prochain sprint

Télécharger les fichiers anonymisés EHCVM 2021–2022, examiner le dictionnaire de variables emploi, vérifier les pondérations et le plan de sondage, puis produire un jeu agrégé documenté. Aucun indicateur EHCVM ne sera publié avant validation de ces étapes.
