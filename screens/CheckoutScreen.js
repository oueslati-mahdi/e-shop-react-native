import React from 'react';

import {
  View,
  Text,
  Button,
  StyleSheet,
  Alert,
} from 'react-native';

export default function CheckoutScreen({
  cart,
  clearCart,
  navigation,
}) {
  const handleCheckout = () => {
    Alert.alert(
      'Commande validée'
    );

    if (clearCart) {
      clearCart();
    }

    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Paiement
      </Text>

      <Text>
        Nombre de produits :
        {' '}
        {cart.length}
      </Text>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Confirmer commande"
          onPress={handleCheckout}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});