import React from 'react';

import {
  View,
  Text,
  Button,
  StyleSheet,
} from 'react-native';

export default function ProductDetailsScreen({
  route,
  navigation,
  addToCart,
}) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.name}>
        {product.name}
      </Text>

      <Text style={styles.price}>
        Prix : {product.price} DT
      </Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <View style={styles.button}>
        <Button
          title="Ajouter au panier"
          onPress={() => addToCart(product)}
        />
      </View>

      <View style={styles.button}>
        <Button
          title="Passer au paiement"
          onPress={() =>
            navigation.navigate('Checkout')
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  price: {
    fontSize: 20,
    color: 'green',
    marginTop: 10,
  },

  description: {
    marginTop: 20,
    fontSize: 16,
  },

  button: {
    marginTop: 20,
  },
});