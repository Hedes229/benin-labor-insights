# BENIN LABOR INSIGHTS

Observatoire indépendant de démonstration consacré au marché du travail béninois. Le projet illustre une chaîne d'analyse : documentation des sources, séparation des millésimes, calculs descriptifs, visualisation interactive et restitution.

> Ce prototype n'est pas un outil officiel de l'État béninois. Il ne collecte aucune donnée personnelle.

## Démarrer

```bash
npm install
npm run dev
```

Build de production :

```bash
npm run build
npm run preview
```

## Jeux de données intégrés

### 1. Indicateurs nationaux 2025

Synthèse CAPPR, *Le marché du travail au Bénin en 2025*, publication du 20 novembre 2026. Le rapport utilise les Indicateurs du développement dans le monde et les estimations modélisées du Bureau international du Travail. Les effectifs et variations d'emploi sont calculés dans le rapport à partir des séries internationales.

- Emploi estimé : 6,539 millions de personnes de 15 ans et plus.
- Variation annuelle : +197,3 milliers (+3,1 %).
- Taux de chômage : 1,6 %.
- Taux d'activité : 76,4 %.
- Répartition sectorielle : agriculture 40,2 %, industrie 18,3 %, services 41,4 %.

Source : https://capprafrica.org/api/v1/publications/le-marche-du-travail-au-benin-en-2025/pdf/fr?v=1b447681

### 2. Indicateurs départementaux ERI-ESI 2018

Résultats de l'Enquête régionale intégrée sur l'emploi et le secteur informel (ERI-ESI), réalisée par l'INSAE avec l'appui technique d'AFRISTAT et l'assistance financière de l'UEMOA. Le tableau départemental intégré présente des taux de chômage BIT, de sous-emploi lié au temps de travail combiné au chômage et de sous-utilisation de la main-d'œuvre.

Source institutionnelle et documentation : https://instad.bj/statistiques/enquetes-et-recensements
Tableau exploité : publication ministérielle fondée sur ERI-ESI 2018 : https://pmepe.gouv.bj/doc/146/download

### 3. EHCVM 2021–2022 (source à traiter dans un sprint ultérieur)

Les microdonnées anonymisées de l'enquête sont diffusées par la Banque mondiale. Le questionnaire contient un module emploi. L'exploitation correcte nécessite l'utilisation des pondérations et la prise en compte du plan de sondage.

Catalogue : https://microdata.worldbank.org/catalog/6272

### 4. Recensement général des entreprises RGE3 (2023)

L'INStaD indique 252 155 unités économiques énumérées en 2023. Cette donnée pourra enrichir un module sur la structure du tissu productif, mais ne doit pas être assimilée à un nombre d'emplois.

Source : https://instad.bj/statistiques/enquetes-et-recensements

## Principes méthodologiques

- Ne jamais fusionner les données d'enquête 2018 avec les estimations nationales modélisées 2025 comme si elles provenaient d'une même collecte.
- Toujours afficher le millésime et le type de source.
- Le taux de chômage ne suffit pas à caractériser la qualité de l'emploi : suivre aussi le sous-emploi et la sous-utilisation de la main-d'œuvre.
- Les séries sectorielles historiques 2015–2024 intégrées dans la démo sont des valeurs approximativement lues sur le graphique du rapport CAPPR et arrondies. Elles sont signalées comme telles. Le point 2025 provient du tableau publié.
- Aucune estimation territoriale récente n'est inventée : les comparaisons par département restent explicitement datées de 2018.

## Stack

React, Vite, Recharts, Lucide React, CSS responsive. Les jeux de données structurés sont dans `src/data/labor.js`.

## Roadmap

1. Sprint 2 : récupérer et traiter les microdonnées EHCVM 2021–2022 avec pondérations et plan de sondage documentés.
2. Sprint 3 : intégrer les séries WDI / ILOSTAT directement par API avec date de récupération et contrôles de cohérence.
3. Sprint 4 : ajouter une carte territoriale si un jeu de données géographiques fiable et compatible avec les indicateurs est disponible.
4. Sprint 5 : tests automatisés, export de rapport et déploiement public.
# benin-labor-insights
