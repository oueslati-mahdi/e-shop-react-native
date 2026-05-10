import React from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const categories = [
  'Electronique',
  'Accessoires',
  'Mode',
];

export default function CategoriesScreen({
  navigation,
}) {
  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate(
                'CategoryProducts',
                {
                  category: item,
                }
              )
            }
          >
            <Text style={styles.text}>
              {item}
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

  card: {
    backgroundColor: '#ddd',
    padding: 20,
    marginBottom: 10,
    borderRadius: 10,
  },

  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});