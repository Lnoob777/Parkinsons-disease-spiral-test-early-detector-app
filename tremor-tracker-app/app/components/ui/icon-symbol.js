import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export function IconSymbol({ name, size = 18, color = '#333' }) {
return (
<View style={[styles.container, { width: size + 6, height: size + 6 }]}>
<Text style={[styles.text, { fontSize: size, color }]}>{name ? name[0].toUpperCase() : '●'}</Text>
</View>
);
}


const styles = StyleSheet.create({ container: { alignItems: 'center', justifyContent: 'center' }, text: { fontWeight: '700' } });