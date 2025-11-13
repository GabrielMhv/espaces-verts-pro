# 📖 Guide de Personnalisation Rapide

Ce guide vous aide à personnaliser rapidement le site pour votre entreprise.

## 🚀 Étapes essentielles (30 minutes)

### 1. Informations de base (10 min)

#### Nom de l'entreprise
Rechercher et remplacer dans **tous les fichiers HTML** :
- `Espaces Verts Pro` → **Votre nom d'entreprise**

#### Coordonnées
Dans **index.html**, **services.html** et **contact.html**, remplacer :

```html
<!-- Téléphone -->
+229 97 00 00 00 → Votre numéro

<!-- Email -->
contact@espacesverts.bj → Votre email

<!-- Adresse -->
Cotonou, Bénin → Votre adresse
Quartier des Cocotiers → Votre quartier
```

#### WhatsApp
Rechercher et remplacer partout :
- `22997000000` → Votre numéro WhatsApp (sans espaces ni +)

---

### 2. Couleurs de la marque (5 min)

Ouvrir **css/style.css** ligne 8-16 :

```css
:root {
    --color-primary: #1B5E20;        /* Votre couleur principale */
    --color-secondary: #F4F1EA;      /* Couleur de fond claire */
    --color-accent: #FF6F00;         /* Couleur d'accentuation */
}
```

**Outils pour choisir des couleurs** :
- https://coolors.co/ (générateur de palettes)
- https://colorhunt.co/ (inspiration)

---

### 3. Logo (5 min)

**Option 1 : Emoji actuel**
Dans tous les fichiers HTML, changer :
```html
<span class="logo-icon">🌿</span> → <span class="logo-icon">🏢</span>
```

**Option 2 : Image PNG/SVG**
```html
<!-- Remplacer -->
<span class="logo-icon">🌿</span>

<!-- Par -->
<img src="images/logo.png" alt="Logo" style="height: 40px;">
```

---

### 4. Slogan et textes (10 min)

#### Page d'accueil - Slogan principal
Dans **index.html** :
```html
<h1 class="hero-title">
    Des espaces verts et des bâtiments<br>
    <span class="highlight">qui respirent la qualité</span>
</h1>
```
→ Modifier avec votre slogan unique

#### Description entreprise
Dans **index.html**, section "À propos" :
```html
<p class="about-description">
    Nous sommes une entreprise béninoise...
</p>
```
→ Écrire votre propre histoire

---

## 📝 Personnalisations avancées (1-2 heures)

### 5. Services

#### Modifier un service existant
Dans **services.html**, trouver le service et modifier :

```html
<div class="service-detail" id="espaces-verts">
    <h2 class="service-detail-title">Votre service</h2>
    <p class="service-detail-description">Description...</p>
    <ul class="service-detail-list">
        <li>✓ Prestation 1</li>
        <li>✓ Prestation 2</li>
    </ul>
</div>
```

#### Ajouter un nouveau service
1. Copier un bloc `<div class="service-detail">...</div>` complet
2. Changer l'ID : `id="nouveau-service"`
3. Modifier tout le contenu
4. Ajouter un lien dans la page d'accueil

---

### 6. Témoignages

Dans **index.html**, section testimonials :

```html
<div class="testimonial-card">
    <div class="testimonial-stars">★★★★★</div>
    <p class="testimonial-text">
        "Témoignage de votre client..."
    </p>
    <div class="testimonial-author">
        <strong>Nom du client</strong>
        <span>Titre/Entreprise</span>
    </div>
</div>
```

**Conseil** : Demandez des témoignages authentiques à vos clients.

---

### 7. Ajouter des images réelles

#### Structure recommandée
```
espaces-verts-pro/
├── images/
│   ├── logo.png
│   ├── hero-bg.jpg
│   ├── about.jpg
│   ├── projet-1.jpg
│   ├── projet-2.jpg
│   └── ...
```

#### Optimiser vos images
1. **Taille maximale** : 300 KB par image
2. **Format** : WebP (meilleur) ou JPG
3. **Résolution** : 1200x800 px pour galerie
4. **Outils gratuits** :
   - https://tinypng.com/ (compression)
   - https://squoosh.app/ (conversion WebP)

#### Remplacer un placeholder
Dans **index.html**, galerie :

```html
<!-- AVANT (placeholder) -->
<div class="gallery-placeholder">
    <span>Avant</span>
    <p>Jardin résidentiel</p>
</div>

<!-- APRÈS (vraie image) -->
<img src="images/projet-1.jpg" alt="Aménagement jardin résidentiel - Avant">
```

---

### 8. Horaires d'ouverture

Dans **contact.html** :

```html
<div class="opening-hours-item">
    <span class="day">Lundi - Vendredi</span>
    <span class="hours">8h00 - 18h00</span>
</div>
```

Modifier selon vos horaires réels.

---

### 9. Google Maps

Dans **contact.html**, remplacer l'URL de la carte :

1. Aller sur https://www.google.com/maps
2. Chercher votre adresse
3. Cliquer sur "Partager" → "Intégrer une carte"
4. Copier le code iframe
5. Remplacer l'iframe existant dans contact.html

---

### 10. Formulaire de contact

#### Option A : WhatsApp uniquement (actuel)
Le formulaire redirige vers WhatsApp → Pas de configuration nécessaire

#### Option B : Recevoir par email (Formspree)
1. Inscription gratuite sur https://formspree.io/
2. Créer un formulaire
3. Copier l'ID de formulaire
4. Dans **contact.html** :

```html
<form 
    action="https://formspree.io/f/VOTRE_ID" 
    method="POST" 
    class="contact-form"
>
```

#### Option C : Google Forms
1. Créer un Google Form
2. Obtenir le lien de partage
3. Remplacer le formulaire par un iframe :

```html
<iframe 
    src="LIEN_GOOGLE_FORM" 
    width="100%" 
    height="800" 
    frameborder="0"
></iframe>
```

---

### 11. Réseaux sociaux

Dans le footer de tous les fichiers HTML :

```html
<div class="footer-social">
    <a href="https://facebook.com/votrepage" class="social-link">f</a>
    <a href="https://instagram.com/votrepage" class="social-link">📷</a>
    <a href="https://wa.me/22997000000" class="social-link">💬</a>
</div>
```

Remplacer par vos vrais liens.

---

## 🎨 Personnalisations visuelles

### 12. Changer la police

Dans tous les fichiers HTML, modifier le `<link>` Google Fonts :

```html
<!-- Police actuelle : Poppins -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- Exemples d'alternatives -->
<!-- Roboto -->
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">

<!-- Open Sans -->
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">

<!-- Montserrat -->
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

Puis dans **css/style.css** :

```css
:root {
    --font-family: 'Roboto', sans-serif; /* Changer ici */
}
```

---

### 13. Modifier les espacements

Dans **css/style.css** :

```css
:root {
    --spacing-xs: 0.5rem;    /* Petit espacement */
    --spacing-sm: 1rem;      /* Moyen */
    --spacing-md: 1.5rem;    /* Standard */
    --spacing-lg: 2rem;      /* Grand */
    --spacing-xl: 3rem;      /* Très grand */
    --spacing-xxl: 4rem;     /* Énorme */
}
```

Augmenter/diminuer selon votre préférence visuelle.

---

### 14. Taille des textes

Dans **css/style.css** :

```css
h1 { font-size: 2.5rem; }   /* Titre principal */
h2 { font-size: 2rem; }     /* Sous-titres */
h3 { font-size: 1.5rem; }   /* Petits titres */
```

Ajuster selon vos besoins.

---

## 🌐 SEO et Référencement

### 15. Titres de pages

Dans chaque fichier HTML, modifier :

```html
<title>Votre Titre - Espaces Verts Pro</title>
```

**Bonnes pratiques** :
- Max 60 caractères
- Inclure mot-clé principal
- Unique pour chaque page

**Exemples** :
- `Aménagement Espaces Verts Cotonou | Espaces Verts Pro`
- `Services Jardinage & Entretien Bâtiments Bénin`
- `Contact Jardinier Professionnel Cotonou`

---

### 16. Meta descriptions

Dans chaque HTML :

```html
<meta name="description" content="Votre description (max 160 caractères)">
```

**Exemple** :
```html
<meta name="description" content="Expert en aménagement d'espaces verts et entretien de bâtiments à Cotonou. Devis gratuit. ☎️ +229 XX XX XX XX">
```

---

### 17. Sitemap

Ouvrir **sitemap.xml** et remplacer :
- `https://votresite.com/` → Votre URL réelle
- `2024-01-01` → Date de dernière modification

---

## ✅ Checklist avant mise en ligne

```
[ ] Nom de l'entreprise modifié partout
[ ] Coordonnées (téléphone, email, adresse) à jour
[ ] Numéros WhatsApp remplacés
[ ] Couleurs de la marque appliquées
[ ] Logo ajouté (si disponible)
[ ] Slogan personnalisé
[ ] Services modifiés selon votre offre
[ ] Témoignages réels ajoutés
[ ] Images réelles ajoutées et optimisées
[ ] Horaires d'ouverture corrects
[ ] Carte Google Maps avec bonne localisation
[ ] Liens réseaux sociaux à jour
[ ] Titres et descriptions SEO personnalisés
[ ] Sitemap.xml avec vraie URL
[ ] Robots.txt vérifié
[ ] Formulaire de contact testé
[ ] Site testé sur mobile
[ ] Site testé sur plusieurs navigateurs
```

---

## 🆘 Besoin d'aide ?

### Problèmes courants

**Le menu mobile ne fonctionne pas**
→ Vérifier que `js/main.js` est bien lié dans le HTML

**Les couleurs ne changent pas**
→ Vider le cache du navigateur (Ctrl+F5)

**Le formulaire ne marche pas**
→ Configurer Formspree ou EmailJS (voir section 10)

**Les images ne s'affichent pas**
→ Vérifier le chemin : `images/nom-fichier.jpg`

---

## 📞 Support technique

Si vous avez besoin d'aide pour la personnalisation :

1. **Tutoriels en ligne** :
   - YouTube : "Modifier un site HTML"
   - OpenClassrooms : "Créer son site web"

2. **Forums** :
   - https://stackoverflow.com/ (anglais)
   - https://www.developpez.net/ (français)

3. **Faire appel à un développeur local** :
   - Chercher "développeur web Bénin" ou "webmaster Cotonou"

---

**Dernière mise à jour** : 2024  
**Temps estimé de personnalisation** : 30 min à 2h selon le niveau

Bon courage ! 🚀
