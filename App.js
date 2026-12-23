import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎱 Corner Pocket POS</Text>
      <Text style={styles.sub}>ခုံ ၁ - 🟢 လွတ်နေသည်</Text>
      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>စတင်မည်</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#F59E0B', fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  sub: { color: '#10B981', fontSize: 18, marginBottom: 20 },
  btn: { backgroundColor: '#10B981', paddingHorizontal: 30, paddingVertical: 14, borderRadius: 10 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
