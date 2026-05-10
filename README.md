
````md
# Mini Application E-commerce - React Native

## Description

Cette application est une mini application mobile e-commerce développée avec React Native et Expo.

Elle permet à l’utilisateur de :

- consulter une liste de produits
- voir les détails d’un produit
- naviguer entre plusieurs sections
- ajouter des produits au panier
- afficher le total du panier
- passer une commande
- consulter un profil utilisateur

## Technologies utilisées

- React Native
- Expo
- React Navigation
- Stack Navigation
- Bottom Tab Navigation
- JavaScript

## Structure du projet

```text
mini-ecommerce/
│
├── App.js
├── package.json
│
├── data/
│   └── products.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── ProductDetailsScreen.js
│   ├── CategoriesScreen.js
│   ├── CategoryProductsScreen.js
│   ├── CartScreen.js
│   ├── CheckoutScreen.js
│   ├── ProfileScreen.js
│   └── SettingsScreen.js
````

## Fonctionnalités

### Onglet Accueil

* Affichage de la liste des produits
* Accès au détail d’un produit
* Ajout d’un produit au panier
* Accès à l’écran de paiement

### Onglet Catégories

* Affichage des catégories
* Filtrage des produits par catégorie
* Accès au détail d’un produit

### Onglet Panier

* Affichage des produits ajoutés au panier
* Calcul du total
* Suppression d’un produit
* Vidage du panier
* Passage à la commande

### Onglet Profil

* Affichage des informations utilisateur
* Accès à l’écran des paramètres

## Installation du projet

Créer le projet avec Expo :

```bash
npx create-expo-app mini-ecommerce --template blank
cd mini-ecommerce
```

Installer React Navigation :

```bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context
```

## Lancer l’application sur mobile

```bash
npx expo start
```

Ensuite :

* ouvrir Expo Go sur le téléphone
* scanner le QR Code
* tester l’application

## Lancer l’application sur le web

Installer les dépendances web :

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
```

Puis lancer :

```bash
npx expo start --web
```

Ou bien :

```bash
npx expo start
```

puis appuyer sur :

```bash
w
```

## Concepts React Native utilisés

* `View` : conteneur principal
* `Text` : affichage de texte
* `Button` : bouton d’action
* `FlatList` : affichage des listes
* `TouchableOpacity` : élément cliquable
* `StyleSheet` : gestion du style
* `useState` : gestion du panier
* `navigation.navigate` : navigation entre écrans
* `route.params` : passage de données entre écrans

