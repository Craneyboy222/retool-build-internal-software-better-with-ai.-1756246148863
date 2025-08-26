import { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { Auth0Client } from '@auth0/auth0-spa-js';

const auth0 = new Auth0Client({
  domain: process.env.REACT_APP_AUTH0_DOMAIN!,
  client_id: process.env.REACT_APP_AUTH0_CLIENT_ID!,
  redirect_uri: window.location.origin
});

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const history = useHistory();

  useEffect(() => {
    (async () => {
      try {
        const isAuthenticated = await auth0.isAuthenticated();
        setIsAuthenticated(isAuthenticated);
        if (isAuthenticated) {
          const user = await auth0.getUser();
          setUser(user);
        }
      } catch (error) {
        console.error('Authentication error', error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async () => {
    await auth0.loginWithRedirect();
  };

  const logout = () => {
    auth0.logout({ returnTo: window.location.origin });
    setIsAuthenticated(false);
    setUser(null);
  };

  return { isAuthenticated, user, loading, login, logout };
};