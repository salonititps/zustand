import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import TextInput from '../../../components/form/TextInput';
import { useLogin } from '../../../store/auth';

const Login = () => {
  const [errors, setErrors] = useState({ userName: '', password: '' });
  const [userName, setUserName] = useState<string>('emilys');
  const [password, setPassword] = useState<string>('emilyspass');

  const { data, onLogin, loading, error, clearError } = useLogin();

  useEffect(() => {
    if (data) {
      clearError();
    }
    if (error) {
      setUserName('');
      setPassword('');
      Alert.alert('Error', error?.message);
      clearError();
    }
  }, [data, error]);

  const validateForm = () => {
    let valid = true;

    if (userName === '') {
      setErrors(prev => ({ ...prev, userName: 'User Name is required.' }));
      valid = false;
    } else setErrors(prev => ({ ...prev, userName: '' }));

    if (password === '') {
      setErrors(prev => ({ ...prev, password: 'Password is required.' }));
      valid = false;
    } else setErrors(prev => ({ ...prev, password: '' }));

    return valid;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;
    await onLogin({ username: userName, password });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        label="User Name"
        value={userName}
        onChangeText={setUserName}
        placeholder="username"
        error={errors.userName}
      />
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="******"
        // secureTextEntry
        error={errors.password}
      />

      <TouchableOpacity
        style={styles.loginBtn}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.loginText}>Login</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 30,
    textAlign: 'center',
  },
  loginBtn: {
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  loginText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});

export default Login;
