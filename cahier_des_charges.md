# Cahier des Charges & Rapport de Projet : Kiki Mariage

Ce document résume l'intégralité du travail réalisé sur la plateforme web "Kiki Mariage" et servira de guide architectural et de prompt de base pour tout développement futur.

---

## 1. Vue d'Ensemble du Projet
Application web "One-Page" luxueuse et interactive développée pour présenter le menu de mariage de Mr & Mrs DOUMGOU (18 Juillet 2026), avec un espace partenaire pour Kiki Traiteur, un livre d'or photo interactif, un recueil d'avis clients, et un Dashboard d'administration complet.

## 2. Stack Technique
- **Framework Frontend** : Next.js 14+ (App Router), React.js.
- **Styling** : Vanilla CSS (`page.module.css`, `globals.css`) avec variables CSS.
- **Backend / Base de données** : Supabase (PostgreSQL, Storage).
- **Hébergement prévu** : Vercel.

## 3. Charte Graphique & Design System
- **Couleurs Principales** : 
  - Écru (`#F5F5DC`) en fond général
  - Doré métallique (`#D4AF37`)
  - Noir profond (`#0a0a0a`) pour le menu luxueux
  - Rouge Bordeaux (`#800020`) pour les accents (boutons, ombres)
- **Esthétique** : "Premium & Waouh" (Glassmorphism, ombres douces, typographies serif luxueuses pour les titres).

## 4. Fonctionnalités Développées (Frontend)

### A. La Page Principale (Landing Page)
1. **Hero Section** : Vidéo d'arrière-plan (ou image cinématique de secours) avec un overlay sombre.
2. **Menu Luxueux** : Affichage stylisé des plats sur fond noir, organisé en catégories.
3. **Section Partenaire** : Mise en avant de Kiki Traiteur avec un bouton de redirection vers la carte interactive (`https://kiki-carte-v.vercel.app/links.html`).
4. **Formulaire de Feedback** : Notation par étoiles (Restauration, Déco, Ambiance) et champ de commentaire.
5. **Galerie Photos (Livre d'or)** : Affichage paginé (grille de 3x3, soit 9 photos par écran). Bouton de téléchargement intégré pour les invités.

### B. Animations & Interactivité "WAOUH"
1. **Splash Screen** : Au chargement, explosion 3D d'émoticônes d'ANNIVERSAIRE  qui s'estompent.
2. **Transition Mobile** : Système de *Slider Vertical* (`scroll-snap`) où chaque section prend tout l'écran et s'enclenche automatiquement au défilement.
3. **Animations 3D (Wow Effect)** : Au défilement, les sections apparaissent en zoomant depuis l'arrière-plan (`wowScaleIn`).
4. **Pluie Interactive** : Pluie d'émoticônes de nourriture (🍗, 🍰) déclenchée à l'entrée dans la zone du Menu.
5. **Bulles de Champagne** : Bulles dorées flottant perpétuellement derrière le texte du menu.

### C. Dashboard Administrateur (`/dashboard`)
- **Accès** : Sécurisé par mot de passe simple (actuel : `kiki2026`).
- **Statistiques** : Affichage en temps réel du nombre de visiteurs (enregistrés de manière invisible sur la page d'accueil avec protection anti-spam par session).
- **Upload de Photos** : Système de téléversement accéléré (en parallèle via `Promise.all`), acceptant les formats d'image classiques et les fichiers **Sony RAW (.arw)**.
- **Gestion de la Galerie** : Affichage de toutes les photos avec possibilité de les supprimer individuellement ou par lot (Multi-sélection).
- **Tableau des Avis** : Liste des retours clients sous forme de tableau paginé (10 par page). Les détails des longs commentaires s'ouvrent dans une fenêtre modale (Pop-up).
- **Exportation CSV** : Bouton permettant de télécharger l'intégralité des retours clients dans un fichier Excel (CSV avec BOM UTF-8).
- **Fonctions de Réinitialisation** : Boutons avec confirmation de sécurité permettant de remettre à 0 le compteur de visiteurs ou de vider entièrement la base des retours clients après la phase de test.

---

## 5. Architecture Base de Données (Supabase)

L'application est connectée à une instance Supabase avec RLS (Row Level Security) activé. Les politiques RLS (SELECT, INSERT, DELETE) ont été configurées via le script `supabase_setup.sql`.

### Identifiants du Projet
> [!IMPORTANT]
> - **NEXT_PUBLIC_SUPABASE_URL** = `https://uopebocrczaaboandztd.supabase.co`
> - **NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY** = `sb_publishable_HjvHs0Cvwrw2rKBqqfSzAw_JHuRwd4G`

### Tables
1. **`mariage_kiki_feedbacks`**
   - `id` (UUID), `rating_food` (1-5), `rating_deco` (1-5), `rating_ambiance` (1-5), `comment` (TEXT), `created_at`.
2. **`mariage_kiki_visitors`**
   - `id` (UUID), `visited_at` (TIMESTAMP). Utilisée pour compter les passages sur le site.

### Storage Bucket
- **`mariage_kiki_photos`** : Bucket public permettant le stockage et la distribution rapide des images de la galerie.

---

## 6. Prompt pour la Prochaine Session

> **Si vous devez relancer une IA pour continuer le projet, copiez le prompt suivant :**
> 
> *"Je travaille sur une application web Next.js/Supabase nommée 'Kiki Anniversaire'. Le design actuel utilise une charte vert/Bordeaux/Noir avec beaucoup d'animations interactives (framer/CSS, scroll-snap mobile, effets de pluie d'émojis). Le projet intègre une base de données Supabase (URL: https://uopebocrczaaboandztd.supabase.co) avec trois entités principales : feedbacks, visiteurs, et un bucket photo. Il y a un Dashboard admin protégé par mot de passe sur la route `/dashboard` offrant des exports CSV, la gestion des photos et des compteurs. L'application utilise les Server et Client Components de l'App Router. Ton rôle est de m'aider à ajouter les nouvelles fonctionnalités suivantes sans casser le responsive très affûté ni les effets visuels 'Waouh' mis en place : [VOTRE NOUVELLE DEMANDE ICI]."*
