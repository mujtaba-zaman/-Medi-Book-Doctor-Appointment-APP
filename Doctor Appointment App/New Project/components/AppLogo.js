import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function AppLogo({ size = 28, withText = true, textSize = 20 }) {
  return (
    <View style={styles.row}>
      <View style={[styles.iconWrap, { width: size, height: size, borderRadius: size / 4 }]}>
        <MaterialIcons name="health-and-safety" size={size * 0.68} color="#0C5EDB" />
      </View>
      {withText ? <Text style={[styles.text, { fontSize: textSize }]}>MediBook</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    backgroundColor: '#E8F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#CCE0FF',
  },
  text: {
    marginLeft: 8,
    color: '#0C5EDB',
    fontWeight: '700',
  },
});
