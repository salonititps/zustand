import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useLogin } from '../../store/auth';
import { useGetMe } from '../../store/app';
import { MeProps } from '../../store/app/useGetMe';

const Home = () => {
  const [loginData, setLoginData] = useState<MeProps>();

  const { logout } = useLogin();
  const { data, getMe, clearGetMe, error } = useGetMe();

  useEffect(() => {
    getMe();
  }, []);

  useEffect(() => {
    if (data) {
      setLoginData(data);
      clearGetMe();
    }
    if (error) {
      clearGetMe();
    }
  }, [data, error]);

  const handleLogout = () => {
    logout();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.welcomeText}>Welcome Home!</Text>
        {loginData && (
          <View style={styles.userInfoContainer}>
            <Text style={styles.userInfoText}>
              Name: {loginData.firstName} {loginData.lastName}
            </Text>
            <Text style={styles.userInfoText}>
              Username: {loginData.username}
            </Text>
            <Text style={styles.userInfoText}>Email: {loginData.email}</Text>
          </View>
        )}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  userInfoContainer: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  userInfoText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
  tokenText: {
    fontSize: 14,
    color: '#666',
    fontFamily: 'monospace',
  },
  logoutBtn: {
    backgroundColor: '#dc3545',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  logoutText: {
    color: '#fff',
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
});

export default Home;
