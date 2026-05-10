import React, { useState } from 'react';
import { Text } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import CategoriesScreen from './screens/CategoriesScreen';
import CategoryProductsScreen from './screens/CategoryProductsScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack({ cart, addToCart }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" options={{ title: 'Accueil' }}>
        {(props) => <HomeScreen {...props} />}
      </Stack.Screen>

      <Stack.Screen name="ProductDetails" options={{ title: 'Détail produit' }}>
        {(props) => <ProductDetailsScreen {...props} addToCart={addToCart} />}
      </Stack.Screen>

      <Stack.Screen name="Checkout" options={{ title: 'Paiement' }}>
        {(props) => <CheckoutScreen {...props} cart={cart} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function CategoriesStack({ addToCart }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Categories" component={CategoriesScreen} options={{ title: 'Catégories' }} />

      <Stack.Screen name="CategoryProducts" options={{ title: 'Produits' }}>
        {(props) => <CategoryProductsScreen {...props} />}
      </Stack.Screen>

      <Stack.Screen name="ProductDetails" options={{ title: 'Détail produit' }}>
        {(props) => <ProductDetailsScreen {...props} addToCart={addToCart} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function CartStack({ cart, removeFromCart, clearCart }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Cart" options={{ title: 'Panier' }}>
        {(props) => (
          <CartScreen
            {...props}
            cart={cart}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Checkout" options={{ title: 'Paiement' }}>
        {(props) => <CheckoutScreen {...props} cart={cart} clearCart={clearCart} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Paramètres' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Accueil" options={{ headerShown: false }}>
          {() => <HomeStack cart={cart} addToCart={addToCart} />}
        </Tab.Screen>

        <Tab.Screen name="Catégories" options={{ headerShown: false }}>
          {() => <CategoriesStack addToCart={addToCart} />}
        </Tab.Screen>

        <Tab.Screen
          name="Panier"
          options={{
            headerShown: false,
            tabBarBadge: cart.length > 0 ? cart.length : null,
          }}
        >
          {() => (
            <CartStack
              cart={cart}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="Profil" options={{ headerShown: false }}>
          {() => <ProfileStack />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}