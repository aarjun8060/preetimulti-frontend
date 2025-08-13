import React from 'react';
import Component from '../components/login/Component';

const Login = ({ setIsAuthenticated }) => {
  return (
      <Component setIsAuthenticated={setIsAuthenticated} />
  );
}

export default Login;