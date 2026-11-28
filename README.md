# Association El Amel CPMC — site web institutionnel

Site trilingue (🇫🇷 `/fr` · 🇩🇿 `/ar` · 🇬🇧 `/en`) de l'**Association El Amel d'aide aux personnes atteintes de cancer**, Centre Pierre et Marie Curie (CPMC), Alger.

- **Stack** : React 19 + Vite 8 + React Router 7, pré-rendu statique (SSG) pour le SEO, aucune dépendance serveur obligatoire.
- **Site officiel** : https://elamelcpmc.com — hébergé sur le VPS de la FAAPAC (nginx), dans un espace séparé.
- **Miroir** : GitHub Pages → https://contactazziyacine-lgtm.github.io/elamel/ (pages déclarant elamelcpmc.com comme adresse canonique).
- **Administration** : `/admin` (CMS en mode démonstration, voir plus bas).

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173/elamel/
npm run build      # build + pré-rendu des 102 pages, sitemap.xml, robots.txt
npm run preview    # tester le build
npm run deploy     # build + publication sur elamelcpmc.com (VPS FAAPAC)
npm run deploy:github  # miroir GitHub Pages
```

> ⚠️ Le dossier `Documents` est synchronisé par iCloud Drive, ce qui rend `npm` et `vite` extrêmement lents. Il est conseillé de cloner le dépôt dans un dossier non synchronisé (ex. `~/dev/elamel`).

## Fonctionnalités

| Domaine | Contenu |
|---|---|
| Pages | Accueil (12 sections), L'association, Accompagnement, Cancer & prévention (centre de ressources + articles), Nos actions (+ fiches), Galerie (lightbox, vidéos YouTube sans cookies), Actualités (recherche, filtres, pagination, partage, articles similaires), Solidarité (don / bénévolat / partenariat), Contact, pages légales, 404 |
| Multilingue | Dictionnaires centralisés `src/i18n/{fr,ar,en}.js`, contenus `{fr, ar, en}`, URLs distinctes, sélecteur de langue, détection de la langue du navigateur sur `/`, arabe en RTL natif (propriétés CSS logiques, flèches inversées, polices IBM Plex Sans Arabic / Noto Kufi Arabic) |
| SEO | HTML pré-rendu par page et par langue, `title`/`description`, canonical, hreflang (+ x-default), Open Graph, JSON-LD (NGO), `sitemap.xml` multilingue, `robots.txt` |
| Accessibilité | Lien d'évitement, navigation clavier (menus, lightbox, menu mobile avec piège de focus), focus visible, labels, messages d'erreur reliés aux champs, réglage de la taille du texte (A−/A+), `prefers-reduced-motion`, contrastes AA |
| Formulaires | Contact, demande d'accompagnement (collecte minimale, **aucune donnée médicale**), bénévole (58 wilayas), partenaire, newsletter — validation, consentement, pot de miel + délai minimal + limitation de fréquence anti-spam |
| Mobile | Mobile first, menu plein écran, barre d'action fixe (Appeler / Accompagnement / Soutenir) |
| Vie privée | Aucun traceur ; Google Maps et YouTube chargés uniquement sur clic |

## Contenus et règle éditoriale

Aucune information n'a été inventée. Sources utilisées :
- **Annuaire des membres de l'UICC** (fiche de l'association) : nom officiel, adresse au CPMC, téléphone, programme mobile de dépistage du cancer du sein depuis 2013, programme pilote colorectal, opération prostate, plaidoyer.
- **Informations fournies par l'association** : adhésion à la FAAPAC (Fédération algérienne des associations de patients atteints de cancer) et spot de sensibilisation (`public/video/spot-el-amel.mp4`, compressé de 122 Mo à 9 Mo en 1080p pour le web ; modifiable dans Admin › Paramètres › Accueil).
- **Fiches de l'OMS / du CIRC** pour les contenus de sensibilisation (sources citées sous chaque article).

La page Facebook n'a pas pu être lue automatiquement (accès réservé aux utilisateurs connectés).

### À compléter / valider par l'association
- [x] Téléphone (0557 72 32 83) et e-mail (association.elamel@yahoo.fr) officiels fournis par l'association.
- [ ] Ajouter les **horaires** d'accueil (Admin › Paramètres).
- [ ] **Coordonnées de don** (RIB / CCP) — l'encart reste masqué tant qu'elles ne sont pas validées.
- [ ] **Équipe**, **partenaires**, **témoignages** (avec consentement écrit), **photos/vidéos** (avec autorisations).
- [ ] Année de création et historique détaillé.
- [ ] Mentions légales : numéro d'agrément, responsable de la publication.
- [ ] **Relecture médicale** des 11 articles du centre d'information (badge « relecture médicale en cours » affiché jusqu'à validation : passer le champ *Validation médicale* à « Validé »).

## Administration (`/admin`)

Tableau de bord (statistiques, dernières publications, formulaires reçus, journal), CRUD complet de : actualités, actions & événements, ressources médicales, FAQ, témoignages, partenaires, équipe, galerie, historique ; paramètres du site ; demandes reçues (export CSV) ; outils (export/import JSON).

- Saisie en **FR / AR / EN** avec indicateur de complétude des traductions.
- Statuts : **brouillon, publié, programmé (date), archivé** ; image (import avec compression) ; **métadonnées SEO** par langue ; sources.
- **Rôles** : super administrateur, administrateur, éditeur (brouillons seulement, pas d'accès aux données personnelles), responsable communication.
- Garde-fous : témoignages et médias non affichés sans consentement ; avertissement à la publication d'un contenu médical non validé.

### ⚠️ Mode démonstration
Sans backend, l'authentification est simulée et les modifications sont stockées **dans le navigateur** uniquement. Deux façons de publier réellement :

1. **Sans serveur (recommandé pour démarrer)** : Admin › Outils › *Exporter les contenus* → déposer le fichier dans `src/data/content.override.json` → `npm run deploy`. Les contenus sont alors pré-rendus et référencés.
2. **Avec Supabase** : exécuter `supabase/schema.sql` (tables `profiles`, `submissions`, `contents` avec règles RLS par rôle), puis renseigner `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` (voir `.env.example`). Les formulaires sont alors envoyés dans la table `submissions` (dépôt anonyme autorisé, lecture réservée aux rôles habilités). Le branchement de l'authentification et du CMS sur Supabase est la prochaine étape.

Alternative simple pour les formulaires : `VITE_FORMS_ENDPOINT` (Formspree, Getform…).

## Structure

```
src/
  config.js            langues, URL du site, base de déploiement
  i18n/                dictionnaires FR / AR / EN + helpers
  data/                contenus initiaux, ressources médicales, pages légales, wilayas
  lib/                 store de contenus (CMS), envoi des formulaires
  components/          Header, Layout (footer, barre mobile, cookies), Seo, Forms, ui
  pages/               pages publiques
  admin/               CMS (schémas, rôles, éditeur, demandes, paramètres)
  entry-server.jsx     rendu serveur pour le pré-rendu
scripts/prerender.js   génération HTML statique, sitemap, robots, 404, admin
supabase/schema.sql    backend optionnel (RLS)
```

## Hébergement sur le VPS de la FAAPAC

| Élément | Valeur |
|---|---|
| Serveur | `41.223.236.84` (hôte SSH `faapac-vps`), Ubuntu 24.04, nginx |
| Fichiers du site | `/var/www/elamel-cpmc` (séparé de `/var/www/faapac-site`) |
| Configuration nginx | `/etc/nginx/sites-available/elamel-cpmc` (modèle : `deploy/nginx-elamel-cpmc.conf`) |
| HTTPS | Let's Encrypt (certbot), renouvellement automatique |
| DNS (Cloudflare) | `A @ → 41.223.236.84` et `A www → 41.223.236.84`, mode « DNS only » |

`npm run deploy` recompile le site et synchronise uniquement `/var/www/elamel-cpmc` : les autres sites du serveur ne sont jamais modifiés.

Pour activer plus tard le proxy Cloudflare (nuage orange), régler d'abord *SSL/TLS → Full (strict)* dans Cloudflare.

## Autre domaine

Pour un domaine dédié (ex. `elamel-cpmc.dz`) : `BASE_PATH=/` et `VITE_SITE_URL=https://elamel-cpmc.dz`, puis ajouter un fichier `public/CNAME`. Le `robots.txt` n'est pris en compte par les moteurs qu'à la racine d'un domaine.
