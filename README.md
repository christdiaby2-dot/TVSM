# 🏠 TVSM - Plateforme Immobilière

**L'immobilier en toute confiance - Côte d'Ivoire**

## 📋 Description

TVSM est une plateforme immobilière moderne conçue spécifiquement pour le marché ivoirien. Elle permet aux utilisateurs d'acheter, de louer et de publier des biens immobiliers en toute sécurité.

## 🎯 Fonctionnalités principales

- ✅ **Recherche avancée** : Filtres par type, prix, localisation, surface
- 🗺️ **Carte interactive** : Visualisation géographique des biens
- 📱 **Design responsive** : Compatible desktop, tablette et mobile
- 🔐 **Annonces vérifiées** : Système de validation admin
- 💬 **Messagerie intégrée** : Communication directe vendeur/acheteur
- ❤️ **Favoris** : Sauvegarde des annonces préférées
- 🏢 **Multi-profils** : Particuliers, agences, administrateurs

## 📁 Structure du projet

```
tvsm/
├── index.html              # Page d'accueil
├── acheter.html            # Page liste biens à vendre
├── louer.html              # Page liste biens à louer
├── detail-annonce.html     # Page détail d'une annonce
├── publier.html            # Page publication d'annonce
├── messagerie.html         # Page messagerie
├── profil.html             # Page profil utilisateur
├── admin.html              # Page administration
├── carte.html              # Page carte interactive
├── style.css               # Fichier CSS principal (commenté)
├── script.js               # Fichier JavaScript
└── README.md               # Ce fichier
```

## 🎨 Design & Identité visuelle

### Couleurs principales
- **Bleu marine** `#1a4d7a` : Confiance, professionnalisme
- **Vert clair** `#3fad7f` : Sécurité, croissance
- **Orange** `#ff8c42` : Call-to-action, dynamisme

### Typographie
- **Titres** : Poppins (moderne, impactant)
- **Corps** : Open Sans (lisible, professionnel)

### Philosophie du design
- Interface **moderne et épurée**
- **Mobile-first** pour accessibilité maximale
- **Icônes universelles** pour réduire la barrière de la langue
- **Animations subtiles** pour une expérience fluide

## 🚀 Installation

1. **Télécharger les fichiers**
   - Tous les fichiers HTML
   - Le fichier `style.css`
   - Le fichier `script.js`

2. **Structure du dossier**
   ```
   Placer tous les fichiers dans le même répertoire
   ```

3. **Ouvrir le site**
   ```
   Double-cliquer sur index.html
   OU
   Héberger sur un serveur web
   ```

## 📄 Pages du site

### 1. **index.html** - Page d'accueil
- Hero section avec slider d'images
- Recherche rapide
- Carrousel d'annonces récentes
- Section "Pourquoi TVSM"

### 2. **acheter.html** - Biens à vendre
- Sidebar de filtres avancés
- Liste d'annonces en grille
- Système de tri
- Pagination

### 3. **louer.html** - Biens à louer
- Même structure que acheter.html
- Filtres adaptés à la location
- Options meublé/non meublé

### 4. **detail-annonce.html** - Détail d'une annonce
- Galerie photos interactive
- Informations complètes du bien
- Carte de localisation
- Formulaire de contact
- Annonces similaires

### 5. **publier.html** - Publier une annonce
- Formulaire multi-étapes (5 étapes)
- Upload de photos
- Validation en temps réel
- Barre de progression

### 6. **messagerie.html** - Messagerie
- Liste de conversations
- Zone de chat en temps réel
- Infos du bien dans le chat
- Statut en ligne

### 7. **profil.html** - Profil utilisateur
- Gestion des annonces
- Liste des favoris
- Statistiques des annonces
- Paramètres du compte

### 8. **admin.html** - Administration
- Tableau de bord avec statistiques
- Validation des annonces
- Gestion des utilisateurs
- Traitement des signalements

### 9. **carte.html** - Carte interactive
- Visualisation géographique
- Filtres de recherche
- Liste des résultats
- Épingles interactives

## 🎯 Fonctionnalités JavaScript

### Navigation
- Menu burger responsive
- Navigation mobile/desktop
- Smooth scroll

### Interactions
- Slider hero automatique
- Galerie photos interactive
- Système de favoris
- Menu flottant

### Formulaires
- Validation en temps réel
- Upload de fichiers
- Prévisualisation d'images
- Multi-étapes

### Messagerie
- Auto-scroll des messages
- Statut en ligne
- Notifications

## 🎨 CSS - Organisation

Le fichier `style.css` est organisé en **26 sections** :

1. Variables & Configuration
2. Reset & Base
3. Typographie
4. Layout & Container
5. Header & Navigation
6. Hero Section
7. Boutons
8. Recherche rapide
9. Formulaires
10. Cartes d'annonces
11. Section "Pourquoi TVSM"
12. Footer
13. Menu flottant
14. Page Header
15. Breadcrumb
16. Listings Section
17. Page détail annonce
18. Page publier
19. Page messagerie
20. Page profil
21. Page admin
22. Page carte
23. Utilitaires
24. Responsive design
25. Animations
26. Print styles

**Toutes les sections sont commentées pour faciliter la personnalisation !**

## 📱 Responsive Design

Le site s'adapte à **3 breakpoints** :

- **Desktop** : > 768px
- **Tablette** : 481px - 768px
- **Mobile** : ≤ 480px

### Adaptations mobiles
- Menu burger
- Colonnes uniques
- Images optimisées
- Boutons tactiles plus grands
- Navigation simplifiée

## 🔧 Personnalisation

### Changer les couleurs
Modifier les variables CSS dans `style.css` :
```css
:root {
    --color-primary: #votre-couleur;
    --color-secondary: #votre-couleur;
    --color-accent: #votre-couleur;
}
```

### Changer les polices
Importer vos polices et modifier :
```css
:root {
    --font-primary: 'Votre-Police', sans-serif;
    --font-secondary: 'Votre-Police', sans-serif;
}
```

### Modifier les images
Remplacer les URLs Unsplash par vos propres images :
```html
<img src="votre-image.jpg" alt="Description">
```

## 🌍 Accessibilité

- Icônes universelles pour réduction de la barrière linguistique
- Contrastes respectant les normes WCAG
- Navigation au clavier
- Textes alternatifs sur les images
- Hiérarchie sémantique HTML5

## 🔮 Évolutions futures possibles

- [ ] Intégration d'une vraie carte (Google Maps / Leaflet)
- [ ] Backend avec base de données
- [ ] Système de paiement en ligne
- [ ] Application mobile native
- [ ] Notifications push
- [ ] Système de notation/avis
- [ ] Chat en temps réel (WebSocket)
- [ ] Multi-langue (FR/EN)

## 📞 Support

Pour toute question ou suggestion :
- Email : support@tvsm.ci
- Téléphone : +225 07 88 11 83 90

## 📄 Licence

Ce projet est un template pour TVSM - Tous droits réservés 2026

## 🇨🇮 Fait en Côte d'Ivoire

Développé avec ❤️ pour le marché immobilier ivoirien

---

**TVSM - L'immobilier en toute confiance** 🏠
