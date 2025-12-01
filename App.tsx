import React from 'react';
import Home from './src/screens/home';
import Login from './src/screens/auth/login';
import { useLogin } from './src/store/auth';

const App = () => {
  const { data } = useLogin();

  return data?.accessToken ? <Home /> : <Login />;
};

export default App;
