<p align="center"><img src="public/logo.svg" width="96" alt="Logo Frigus"></p>

# Frigus

**Le contenu du frigo et la liste de courses.**

## Fonctionnalités

- Produits avec quantité, seuil minimal et date limite.
- Repérage des produits à racheter ou à consommer vite.
- Liste de courses à cocher, copier ou télécharger.

## Aperçu

*Captures réalisées avec des données de démonstration.*

### Dans le frigo

![Dans le frigo](docs/captures/accueil.png)

### Liste de courses

![Liste de courses](docs/captures/courses.png)

### Sur téléphone

<p align="center"><img src="docs/captures/mobile.png" width="300" alt="Frigus sur téléphone"></p>

## Démarrage

```bash
npm install
npx prisma db push
npm run dev
```

| Commande | Action |
| --- | --- |
| `npm run dev` | `next dev` |
| `npm run build` | `next build` |
| `npm run start` | `next start` |
| `npm run postinstall` | `prisma generate` |

## Documentation technique

Gestion du frigo et liste de courses (Next.js, Prisma, SQLite).

```
prisma/schema.prisma      Modèles Product, FridgeItem, ShoppingItem
src/
  app/                    Routes Next.js : pages minces et routes API minces
    api/                  Chaque route délègue à src/server
  features/
    fridge/               Écran du frigo : vue, formulaire, ligne, hook, utilitaires
    shopping/             Écran des courses : vue, formulaire, ligne, hook, export
  components/
    layout/               Navigation
    ui/                   Logo, icônes et sélecteur de catégories
  server/                 Logique métier et accès à la base (jamais importé côté client)
  lib/                    Client API, constantes, instance Prisma
  types/                  Types partagés
```

### Lien avec d'autres applications (Triviae)

Frigus fournit le contenu du frigo : `GET /api/frigo` -> `{ "items": [{ name, category, quantity, unit, expiresAt }] }`
(seuls les produits dont la quantité est supérieure à 0).
Le lien se crée dans **Triviae > Liens > Lier des applications** : « Recipere reçoit le contenu du frigo de Frigus ».
