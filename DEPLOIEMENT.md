# 🚀 Guide de Déploiement

Ce guide explique comment mettre votre site en ligne, étape par étape.

## 📌 Avant de commencer

### Prérequis
- [ ] Le site est personnalisé (voir GUIDE_PERSONNALISATION.md)
- [ ] Tous les liens ont été testés localement
- [ ] Les images sont optimisées (< 300 KB chacune)
- [ ] Le site fonctionne sur mobile

---

## 🌍 Option 1 : GitHub Pages (GRATUIT, Recommandé pour débuter)

### Avantages
✅ 100% gratuit  
✅ Facile à utiliser  
✅ HTTPS automatique  
✅ Mise à jour simple  

### Étapes

#### 1. Créer un compte GitHub
1. Aller sur https://github.com/
2. Cliquer sur "Sign up" (S'inscrire)
3. Suivre les instructions

#### 2. Créer un nouveau repository (dépôt)
1. Cliquer sur "+" en haut à droite → "New repository"
2. Nom du dépôt : `espaces-verts-pro` (ou autre nom)
3. Cocher "Public"
4. NE PAS cocher "Add a README"
5. Cliquer sur "Create repository"

#### 3. Uploader les fichiers

**Méthode A : Interface web (plus simple)**
1. Sur la page du dépôt, cliquer sur "uploading an existing file"
2. Glisser-déposer TOUS vos fichiers :
   - index.html
   - services.html
   - contact.html
   - css/style.css
   - js/main.js
   - robots.txt
   - sitemap.xml
   - etc.
3. Écrire un message : "Premier déploiement"
4. Cliquer sur "Commit changes"

**Méthode B : Git (ligne de commande)**
```bash
# Se placer dans votre dossier de projet
cd espaces-verts-pro

# Initialiser Git
git init

# Ajouter tous les fichiers
git add .

# Faire un commit
git commit -m "Premier déploiement"

# Ajouter le dépôt distant (remplacer USERNAME et REPO)
git remote add origin https://github.com/USERNAME/REPO.git

# Envoyer sur GitHub
git branch -M main
git push -u origin main
```

#### 4. Activer GitHub Pages
1. Sur GitHub, aller dans votre dépôt
2. Cliquer sur "Settings" (Paramètres)
3. Dans le menu de gauche : "Pages"
4. Sous "Source" : sélectionner "main" branch
5. Cliquer sur "Save"
6. Attendre 1-2 minutes

#### 5. Accéder à votre site
Votre site sera disponible sur :
```
https://USERNAME.github.io/REPO/
```

**Exemple** : https://john-doe.github.io/espaces-verts-pro/

---

## 🎯 Option 2 : Netlify (GRATUIT, Plus performant)

### Avantages
✅ Gratuit  
✅ Très rapide  
✅ Domaine personnalisé inclus (.netlify.app)  
✅ HTTPS automatique  
✅ Formulaires natifs (100/mois)  

### Étapes

#### Méthode A : Drag & Drop (plus simple)

1. **Aller sur Netlify**
   - https://www.netlify.com/
   - Cliquer sur "Sign up" (avec GitHub, Google ou Email)

2. **Déployer le site**
   - Cliquer sur "Add new site" → "Deploy manually"
   - Glisser-déposer le DOSSIER complet de votre projet
   - Attendre 30 secondes

3. **C'est en ligne !**
   - Votre site est immédiatement accessible
   - URL automatique : `random-name-12345.netlify.app`

4. **Personnaliser le domaine**
   - Cliquer sur "Site settings" → "Domain management"
   - Cliquer sur "Options" → "Edit site name"
   - Choisir : `espaces-verts-pro.netlify.app`

#### Méthode B : Avec Git (déploiement continu)

1. **Pousser sur GitHub** (voir Option 1, étape 3)

2. **Connecter Netlify à GitHub**
   - Sur Netlify : "Add new site" → "Import an existing project"
   - Choisir "GitHub"
   - Autoriser l'accès
   - Sélectionner votre dépôt

3. **Configuration (automatique)**
   - Build command : (laisser vide)
   - Publish directory : (laisser vide ou mettre `/`)
   - Cliquer sur "Deploy site"

4. **Déploiement automatique**
   - À chaque `git push`, le site se met à jour automatiquement

---

## 🏢 Option 3 : Hostinger (PAYANT ~1€/mois)

### Avantages
✅ Domaine personnalisé inclus (.com, .bj, .fr, etc.)  
✅ Serveurs en Afrique (meilleure vitesse locale)  
✅ Support technique en français  
✅ Email professionnel inclus  

### Étapes

1. **Acheter un hébergement**
   - Aller sur https://www.hostinger.fr/ (ou .com)
   - Choisir "Hébergement Web" (le moins cher suffit)
   - Sélectionner un nom de domaine (ex: espacesverts.bj)
   - Payer (carte bancaire ou mobile money)

2. **Se connecter au panneau de contrôle**
   - Aller sur hpanel.hostinger.com
   - Se connecter avec vos identifiants

3. **Uploader les fichiers**
   
   **Via File Manager (plus simple)** :
   1. Cliquer sur "File Manager"
   2. Aller dans le dossier `public_html`
   3. Supprimer les fichiers par défaut (index.html)
   4. Cliquer sur "Upload"
   5. Uploader TOUS vos fichiers
   
   **Via FTP (plus rapide pour beaucoup de fichiers)** :
   1. Télécharger FileZilla : https://filezilla-project.org/
   2. Dans Hostinger : "FTP Accounts" → Créer un compte
   3. Ouvrir FileZilla
   4. Entrer : Hôte, Nom d'utilisateur, Mot de passe, Port
   5. Glisser vos fichiers dans `public_html`

4. **Accéder à votre site**
   - Votre site est accessible sur : `http://votredomaine.com`
   - HTTPS peut prendre 24h pour être activé

5. **Activer HTTPS (SSL)**
   - Dans Hostinger : "SSL"
   - Cliquer sur "Install SSL"
   - Attendre 10-15 minutes

---

## 🌟 Option 4 : Vercel (GRATUIT)

### Similaire à Netlify

1. **Aller sur Vercel**
   - https://vercel.com/
   - "Sign up" avec GitHub

2. **Importer le projet**
   - "Add New" → "Project"
   - Sélectionner votre dépôt GitHub
   - Cliquer sur "Deploy"

3. **C'est en ligne !**
   - URL : `espaces-verts-pro.vercel.app`

---

## 🔒 Configuration HTTPS (Sécurité)

### GitHub Pages & Netlify & Vercel
✅ HTTPS automatiquement activé  
✅ Rien à faire

### Hostinger
1. Panneau de contrôle → "SSL"
2. Installer le certificat gratuit (Let's Encrypt)
3. Forcer HTTPS dans `.htaccess` :

```apache
# Créer un fichier .htaccess dans public_html
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

---

## 🔧 Après le déploiement

### 1. Vérifier le site
- [ ] Toutes les pages s'affichent correctement
- [ ] Les liens fonctionnent
- [ ] Le formulaire de contact fonctionne
- [ ] Le site est responsive sur mobile
- [ ] WhatsApp fonctionne

### 2. Configurer le sitemap
Ouvrir **sitemap.xml** et remplacer :
```xml
<loc>https://votresite.com/</loc>
```
Par votre vraie URL.

### 3. Soumettre à Google
1. Aller sur https://search.google.com/search-console
2. Ajouter votre site
3. Soumettre le sitemap : `https://votresite.com/sitemap.xml`

### 4. Configurer Google Analytics (optionnel)
1. Créer un compte sur https://analytics.google.com/
2. Obtenir le code de tracking (ID: G-XXXXXXXXXX)
3. Ajouter avant `</head>` dans tous les HTML :

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 📱 Domaine personnalisé

### Avec Netlify (GRATUIT)
1. Acheter un domaine sur :
   - Namecheap.com
   - OVH.com
   - GoDaddy.com
   
2. Dans Netlify : "Domain settings" → "Add custom domain"
3. Suivre les instructions pour configurer les DNS

### Avec GitHub Pages (GRATUIT)
1. Acheter un domaine
2. Dans les paramètres DNS, ajouter :
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   
   Type: CNAME
   Name: www
   Value: USERNAME.github.io
   ```
3. Sur GitHub : Settings → Pages → Custom domain

---

## 🔄 Mettre à jour le site

### GitHub Pages / Netlify / Vercel (avec Git)
```bash
# Modifier vos fichiers localement

# Ajouter les changements
git add .

# Commit
git commit -m "Mise à jour du contenu"

# Envoyer sur GitHub
git push

# → Le site se met à jour automatiquement (1-2 min)
```

### Hostinger (FTP)
1. Modifier les fichiers localement
2. Ouvrir FileZilla
3. Uploader les fichiers modifiés
4. → Mise à jour immédiate

### Netlify (Drag & Drop)
1. Modifier les fichiers localement
2. Aller sur Netlify → Deploys
3. Drag & drop le nouveau dossier
4. → Mise à jour en 30 secondes

---

## ⚡ Optimisation des performances

### 1. Minifier CSS et JS (optionnel)
Utiliser des outils en ligne :
- https://www.minifier.org/ (CSS)
- https://javascript-minifier.com/ (JS)

### 2. Activer la compression (Hostinger)
Créer/modifier `.htaccess` :
```apache
# Activer la compression Gzip
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>

# Cache navigateur
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

---

## 🆘 Dépannage

### "Le site ne s'affiche pas"
- Attendre 5-10 minutes après le déploiement
- Vider le cache du navigateur (Ctrl+Shift+Delete)
- Essayer en navigation privée

### "Les CSS ne s'appliquent pas"
- Vérifier que `css/style.css` est bien uploadé
- Vérifier le chemin dans le HTML : `<link href="css/style.css">`

### "Le menu mobile ne marche pas"
- Vérifier que `js/main.js` est bien uploadé
- Ouvrir la console (F12) pour voir les erreurs

### "Erreur 404"
- Vérifier que `index.html` est à la racine
- Pas dans un sous-dossier

---

## ✅ Checklist finale

```
[ ] Site déployé et accessible en ligne
[ ] HTTPS activé (cadenas vert dans le navigateur)
[ ] Toutes les pages fonctionnent
[ ] Formulaire de contact testé
[ ] WhatsApp fonctionne
[ ] Site responsive sur mobile vérifié
[ ] Sitemap.xml avec bonne URL
[ ] Site soumis à Google Search Console
[ ] Domaine personnalisé configuré (optionnel)
[ ] Google Analytics installé (optionnel)
[ ] Sauvegarde des fichiers effectuée
```

---

## 📞 Support

**Problème technique ?**
1. Vérifier les forums de la plateforme (GitHub, Netlify, etc.)
2. Contacter le support client de votre hébergeur
3. Chercher sur Stack Overflow en anglais

**Besoin d'aide pour le déploiement ?**
Engager un développeur local pour 1-2h de consultation.

---

**Félicitations ! 🎉 Votre site est maintenant en ligne et accessible au monde entier !**

N'oubliez pas de :
- Partager le lien sur vos réseaux sociaux
- Ajouter l'URL sur vos cartes de visite
- Mettre l'URL dans votre signature email
- Enregistrer votre entreprise sur Google My Business

Bon succès ! 🚀🌿
