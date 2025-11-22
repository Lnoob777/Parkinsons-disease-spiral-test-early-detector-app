import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';


export function HapticTab({ label, onPress, active }) {
return (
<TouchableOpacity onPress={onPress} style={[styles.container, active && styles.active]}>
<View>
<Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
</View>
</TouchableOpacity>
);
}


const styles = StyleSheet.create({
container: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginHorizontal: 6 },
active: { backgroundColor: '#e6f0ff' },
label: { fontSize: 13, color: '#333' },
labelActive: { color: '#0b3d91', fontWeight: '600' },
});