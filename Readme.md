# FitZone 💪 - Site Web Fitness Moderne

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 📋 Description

**FitZone** est un site web moderne et responsive conçu pour une salle de fitness. Il offre une expérience utilisateur immersive avec des animations fluides, un design épuré et une interface intuitive. Le site présente les programmes d'entraînement, les coachs, les tarifs et permet aux visiteurs de prendre contact facilement.

## ✨ Fonctionnalités Principales

### 🎯 Navigation
- Menu de navigation fixe avec effet de transparence au scroll
- Menu hamburger responsive pour mobile
- Navigation fluide avec défilement animé vers les sections
- Logo distinctif avec effet visuel "FITZONE"

### 🏠 Sections du Site

#### 1. **Hero Section** - Page d'accueil
- Bannière plein écran avec titre accrocheur
- Overlay sombre pour améliorer la lisibilité
- Call-to-action principal "Commencer maintenant"
- Indicateur de défilement animé

#### 2. **Programmes** - Nos offres d'entraînement
Quatre programmes fitness complets :
- 💪 **Musculation** - Développement musculaire et force
- 🏃 **Cardio** - Endurance et perte de poids
- 🏋️ **CrossFit** - Entraînement fonctionnel haute intensité
- 🧘 **Yoga** - Équilibre corps-esprit

Chaque programme inclut :
- Icône représentative
- Description détaillée
- Liste de fonctionnalités (✓)
- Bouton d'action "En savoir plus"

#### 3. **Coachs** - Notre équipe d'experts
Présentation de 4 coachs professionnels :
- **Abdilah Habbat** - Spécialiste Musculation (10 ans d'expérience)
- **Nezha Bidouane** - Experte Cardio & HIIT (Ancienne athlète olympique)
- **Reda Lkerouch** - Coach CrossFit (Champion national, certifié Level 3)
- **Salah Lmouden** - Professeure Yoga (Diplômée en Inde, 8 ans d'expérience)

#### 4. **Tarifs** - Abonnements flexibles
Trois formules d'abonnement adaptées à tous les besoins :

| Formule | Prix | Accès Salle | Programmes | Suivi | Cours | Nutrition |
|---------|------|-------------|------------|-------|-------|-----------|
| **Basic** | 29€/mois | ✓ | 1 au choix | ✗ | ✗ | ✗ |
| **Standard** ⭐ | 49€/mois | ✓ | Tous | ✓ | ✓ | ✗ |
| **Premium** | 79€/mois | ✓ | Tous | ✓ | ✓ | ✓ |

⭐ *Standard* est l'offre la plus populaire avec badge distinctif

#### 5. **Témoignages** - Avis clients
- 3 témoignages authentiques avec notes 5 étoiles (★★★★★)
- Avatars des membres
- Informations sur le programme suivi
- Citations inspirantes

#### 6. **Contact** - Nous joindre
**Informations complètes :**
- 📍 **Adresse** : Lot Al Moustakbal, Rue Jaouhara, Casablanca, Maroc
- 📞 **Téléphone** : +212 718-555041
- ✉️ **Email** : contact@fitzone.fr
- ⏰ **Horaires** : 
  - Lun-Ven: 6h-22h
  - Sam-Dim: 8h-20h

**Formulaire de contact avec validation :**
- Champs : Nom complet, Email, Téléphone, Message
- Validation en temps réel des champs requis
- Messages d'erreur personnalisés
- Confirmation d'envoi avec message de succès

### 🎨 Éléments Interactifs

- **Animations au scroll** : Effets fade-up, fade-right, fade-left, zoom-in
- **Bouton "Retour en haut"** : Apparaît après défilement de 300px
- **Hover effects** : Survol des cartes et boutons
- **Formulaire intelligent** : Validation des champs avec feedback visuel

## 🛠️ Technologies Utilisées

- **HTML5** - Structure sémantique et accessible
- **CSS3** - Styles modernes avec Flexbox et Grid
  - Variables CSS pour la cohérence des couleurs
  - Animations et transitions fluides
  - Media queries pour le responsive design
- **JavaScript Vanilla** - Interactivité sans framework
  - Manipulation du DOM
  - Gestion des événements
  - Validation de formulaire

## 📁 Structure du Projet

```
fitness-app/
│
├── index.html          # Page principale HTML
├── style.css           # Feuille de styles CSS
├── script.js           # Code JavaScript
└── README.md           # Documentation (ce fichier)
```

## 🎨 Design & UX

### Palette de Couleurs
- **Primaire** : Gradient orange-rouge (#ff6b35 → #ff4757)
- **Fond** : Noir profond (#0a0a0a) avec variations (#111, #1a1a1a)
- **Texte** : Blanc (#fff) et gris clair (#ddd, #999)
- **Accent** : Orange vif pour les call-to-action

### Typographie
- Police moderne sans-serif optimisée pour la lisibilité
- Hiérarchie claire des titres (h1-h4)
- Espacement adapté pour la lecture

### Responsive Design
Le site s'adapte à toutes les tailles d'écran :
- 📱 **Mobile** : < 768px (menu hamburger, grille 1 colonne)
- 💻 **Tablette** : 768px - 1024px (grille 2 colonnes)
- 🖥️ **Desktop** : > 1024px (grille 3-4 colonnes, effets complets)

## 🚀 Installation & Lancement

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune installation de dépendance requise

### Étapes d'installation

1. **Cloner ou télécharger le projet**
   ```bash
   git clone https://github.com/votre-username/fitness-app.git
   ```

2. **Ouvrir le projet**
   ```bash
   cd fitness-app
   ```

3. **Lancer le site**
   - Double-cliquer sur [`index.html`](index.html)
   - Ou utiliser un serveur local (Live Server pour VS Code)

Le site fonctionne directement sans compilation ni build !

## 📱 Compatibilité

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

## 🔧 Personnalisation

### Modifier les couleurs
Dans [`style.css`](style.css), ajustez les variables CSS :
```css
:root {
    --primary-color: #ff6b35;
    --secondary-color: #ff4757;
    --bg-dark: #0a0a0a;
}
```

### Ajouter un nouveau programme
Dans [`index.html`](index.html), dupliquez une carte programme :
```html
<div class="programme-card" data-aos="fade-up">
    <div class="programme-icon">🎯</div>
    <h3>Nouveau Programme</h3>
    <p>Description...</p>
    <!-- ...existing code... -->
</div>
```

### Modifier les animations
Dans [`script.js`](script.js), ajustez les paramètres AOS ou ajoutez de nouvelles animations.

## 📄 Fichiers Détaillés

### [`index.html`](index.html)
- Structure HTML5 sémantique
- Meta tags pour SEO et responsive
- Sections organisées avec IDs pour navigation
- Formulaire de contact avec attributs de validation

### [`style.css`](style.css)
- Reset CSS pour cohérence cross-browser
- Variables CSS pour maintenance facile
- Classes utilitaires réutilisables
- Media queries mobile-first

### [`script.js`](script.js)
- Navigation sticky avec changement de style au scroll
- Toggle du menu hamburger mobile
- Smooth scroll vers les sections
- Validation de formulaire en temps réel
- Bouton "Retour en haut" avec apparition progressive

## 🌟 Points Forts

- ✅ **100% Responsive** - Adapté à tous les écrans
- ✅ **Performances optimisées** - Chargement rapide
- ✅ **Accessible** - Sémantique HTML et attributs ARIA
- ✅ **SEO-friendly** - Meta tags et structure claire
- ✅ **Code propre** - Commenté et organisé
- ✅ **Aucune dépendance** - HTML/CSS/JS vanilla

## 📈 Améliorations Futures

- [ ] Intégration d'un système de réservation en ligne
- [ ] Blog avec articles fitness
- [ ] Espace membre avec suivi de progression
- [ ] Galerie photos/vidéos avant-après
- [ ] Intégration d'une carte interactive
- [ ] Multi-langue (FR/EN/AR)
- [ ] Mode sombre/clair
- [ ] Connexion API pour le formulaire de contact

## 👨‍💻 Auteur

**Achraf Arrouf**
- Portfolio : [Achraf_Arrouf.com]
- GitHub : [@ach45raf]
- Email : contact@fitzone.fr

Créé avec ❤️ pour la passion du fitness et du code

## 📄 Licence

Ce projet est un exemple de site web à des fins éducatives et de démonstration.

## 🙏 Remerciements

- Inspiration design : Tendances fitness modernes 2026
- Icônes : Emojis Unicode natifs
- Communauté : Merci aux testeurs et contributeurs

---

**Transforme ton corps, dépasse tes limites avec FitZone !** 💪🔥

*Dernière mise à jour : 2026*