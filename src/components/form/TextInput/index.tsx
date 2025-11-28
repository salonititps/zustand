import React from 'react';
import { TextInput as Input, View, Text, StyleSheet } from 'react-native';

type Props = {
  label: string;
  value: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
  onChangeText: (text: string) => void;
};

const TextInput = ({
  label,
  value,
  placeholder,
  secureTextEntry,
  error,
  onChangeText,
}: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Input
        value={value}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        onChangeText={onChangeText}
        style={[styles.input, error && { borderColor: 'red' }]}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 18 },
  label: { fontSize: 16, marginBottom: 6, color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  error: { marginTop: 4, color: 'red', fontSize: 13 },
});

export default TextInput;
