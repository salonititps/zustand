import React, { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ItemType {
  id: string;
  title: string;
}

interface ListItemProps {
  item: ItemType;
}

const ListItem = ({ item }: ListItemProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{item?.title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginVertical: 6,
    marginHorizontal: 12,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
    color: '#000',
  },
});

export default ListItem;
