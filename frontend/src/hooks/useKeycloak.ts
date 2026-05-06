export const useKeycloak = () => {
  return {
    keycloak: {
      authenticated: true,
      tokenParsed: { preferred_username: 'Demo User' },
      login: () => alert('Login requires Keycloak Server!'),
      logout: () => alert('Logout requires Keycloak Server!')
    },
    initialized: true
  };
};
