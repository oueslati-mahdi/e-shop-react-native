import React from 'react';

import {
  View,
 Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import products from '../data/products';

export default function CategoryProductsScreen({
  route,
  navigation,
}) {
  const { category } = route.params;

  const filteredProducts = products.filter(
    (item) => item.category === category
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {category}
      </Text>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) =>
          item.id.toString()
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate(
                'ProductDetails',
                {
                  product: item,
                }
              )
            }
          >
            <Text style={styles.name}>
              {item.name}
            </Text>

            <Text style={styles.price}>
              {item.price} DT
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  price: {
    color: 'green',
    marginTop: 5,
  },
});