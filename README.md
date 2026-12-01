# AgriÉlevage Manager — reconstruction de sauvegarde

Cette version est une reconstruction de travail à partir du JavaScript compilé récupéré de l'application. Elle reprend l'interface et les modules visibles, mais n'est pas certifiée identique à la version en ligne.

## Configuration
1. Installez Node.js (version LTS) et Git.
2. Copiez `.env.local.example` vers `.env.local`.
3. Dans `.env.local`, renseignez `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` (clé publishable/anon du projet Supabase existant — jamais une clé secrète/service-role).
4. Dans le terminal à la racine : `npm install`, puis `npm run dev`.
5. Ouvrez http://localhost:3000.

## Déploiement
Le dépôt peut être importé dans Vercel après vérification locale. Les mêmes variables d'environnement doivent être configurées dans Vercel. Cette sauvegarde ne lance aucune migration et ne modifie pas directement les tables Supabase.

## Modules
Tableau de bord, Animaux, Lots et bassins, Reproduction, Santé et soins, Alimentation, Stocks, Mouvements, Production, Finances, Contacts, Tâches et Rapports.

## Important
Les tables et vues Supabase attendues sont celles du projet d'origine. La reconstruction utilise notamment les vues `farm_dashboard_metrics` et `farm_low_stock_items`; si celles-ci ou les tables n'existent pas dans le projet, certaines sections peuvent afficher des erreurs. Vérifiez et testez avant toute mise en production.
