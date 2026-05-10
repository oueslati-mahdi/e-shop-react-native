import React from 'react';

import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
} from 'react-native';

export default function CartScreen({
  cart,
  navigation,
  removeFromCart,
  clearCart,
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item, index) =>
          index.toString()
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.name}
            </Text>

            <Text>
              {item.price} DT
            </Text>

            <Button
              title="Supprimer"
              color="red"
              onPress={() =>
                removeFromCart(item.id)
              }
            />
          </View>
        )}
      />

      <Text style={styles.total}>
        Total : {total} DT
      </Text>

      <Button
        title="Passer commande"
        onPress={() =>
          navigation.navigate('Checkout')
        }
      />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Vider panier"
          color="red"
          onPress={clearCart}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },

  card: {
    backgroundColor: '#eee',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  total: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 20,
  },
});