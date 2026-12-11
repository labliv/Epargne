# 📋 Cahier des charges — Appli Suivi d'Épargne

> Source de vérité du projet. Ce fichier est versionné dans le dépôt et lu par les sessions Vibe Code.
> Dernière mise à jour : 11 décembre 2026.

---

## 🎯 Vue d'ensemble

Application web (puis mobile) qui affiche le suivi d'épargne de l'utilisateur à partir de son Google Sheet « Mon épargne », via une API Google Apps Script déjà en place.

**Utilisateur :** Clément (usage personnel, un seul compte).
**Principe clé :** l'appli ne modifie jamais le Google Sheet. Elle est en lecture seule.

## 🔌 API existante

- Web App Google Apps Script exposant 4 onglets du sheet en JSON via `GET` :
  - `synthese` : totaux, versements, retraits, PnL (€ et %, global/positions/brut/net)
  - `positions` : positions par compte (PEA, CTO, CRYPTO, AV, LIVRET, PEE, PERCOL, PER-O, OR, PEA-PME, ONE PIECE)
  - `sortiesPosition` : sorties par position
  - `historique` : historique des performances
- URL de base : dans le fichier `AppScript/HTML` du dépôt et le fichier API-url.txt du Drive (non committé).
- **Sécurité** : l'API exige le paramètre `?cle=...`. Le secret est stocké dans les Propriétés du script côté Google, et côté appli dans une variable d'environnement (`API_KEY`). **Jamais dans le code, jamais dans Git.**

## 🧱 Jalons

### Jalon 1 — Socle (en cours)

Une application web qui appelle l'API et affiche les données réelles.

- [ ] Squelette de l'appli dans un dossier `app/` du dépôt (choix technologique simple : site web statique ou framework léger, au choix de l'agent)
- [ ] Lecture de l'API via l'URL stockée en variable d'environnement (`API_URL` + `API_KEY`)
- [ ] Écran Accueil : total d'épargne, versements, retraits, PnL global (€ et %)
- [ ] Gestion des erreurs : API injoignable, accès refusé (message clair à l'utilisateur)
- [ ] Écran de démonstration fonctionnel en local

**Critère de validation :** ouvrir l'appli en local et voir ses vraies données à jour.

### Jalon 2 — Écrans complets

- [ ] Écran Positions : liste des comptes avec valeur et performance
- [ ] Écran Historique : graphique d'évolution dans le temps
- [ ] Navigation entre les écrans

### Jalon 3 — Mobile

- [ ] Interface responsive utilisable sur téléphone
- [ ] Ou passage à un framework multiplateforme si nécessaire

### Jalon 4 — Extras

- [ ] Page de détail par position (avec `sortiesPosition`)
- [ ] Filtres et périodes personnalisées
- [ ] Alertes / notifications (si pertinent)

## 🧭 Organisation des écrans

Les écrans de l'appli sont **indépendants des onglets de l'API** : les 4 onglets sont la source de données, les écrans sont organisés par besoin de l'utilisateur. Principe : un écran = une question que l'utilisateur se pose.

Premier découpage de référence (à ajuster au fil des jalons) :

| Écran | Contenu | Source API |
|---|---|---|
| Vue d'ensemble | Total, PnL global, photo du jour | `synthese` |
| Par compte | Une vue par grand type (PEA, CTO, CRYPTO, AV, épargne de précaution...) | `positions` |
| Performance | Graphiques d'évolution, PnL dans le temps | `historique` |
| Mouvements | Versements, retraits, sorties de position | `sortiesPosition` + `synthese` |
| Détail d'une position | Accessible en cliquant depuis les listes | `positions` + `sortiesPosition` |

Ce découpage est évolutif : on commence simple au jalon 1, on utilise l'appli, puis on ajuste les écrans selon les besoins réels.

## 📐 Règles du projet

- Chaque jalon est validé avant de passer au suivant.
- Le secret de l'API n'apparaît jamais dans le code source, les commits ou ce fichier.
- Mettre à jour le README.md quand la structure du dépôt évolue (scripts + appli).
- Commits réguliers, un par fonctionnalité, puis `git push` vers `origin/main`.
