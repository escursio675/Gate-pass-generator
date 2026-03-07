// import { createContext, useContext, useState, useEffect } from 'react';

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [role, setRole] = useState(null);

//   useEffect(() => {
//     const savedRole = localStorage.getItem('role');
//     if (savedRole) {
//       setRole(savedRole);
//     }
//   }, []);

//   const login = (selectedRole) => {
//     setRole(selectedRole);
//     localStorage.setItem('role', selectedRole);
//   };

//   const logout = () => {
//     setRole(null);
//     localStorage.removeItem('role');
//   };

//   return (
//     <AuthContext.Provider value={{ role, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const context = useContext(AuthContext);

//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }

//   return context;
// }





// import { createContext, useContext, useState, useEffect } from 'react';

// const AuthContext = createContext(null);
// const API_BASE = 'http://localhost:5000/api';

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(null);

//   /* Restore login on refresh */
//   useEffect(() => {
//     const savedUser = localStorage.getItem('user');
//     const savedToken = localStorage.getItem('token');

//     if (savedUser && savedToken) {
//       setUser(JSON.parse(savedUser));
//       setToken(savedToken);
//     }
//   }, []);

//   /* REAL LOGIN */
//   const login = async (username, password) => {
//     const res = await fetch(`${API_BASE}/auth/login`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ username, password }),
//     });

//     if (!res.ok) {
//       throw new Error('Invalid credentials');
//     }

//     const data = await res.json();

//     setUser(data.user);
//     setToken(data.token);

//     localStorage.setItem('user', JSON.stringify(data.user));
//     localStorage.setItem('token', data.token);
//   };

//   const logout = () => {
//     setUser(null);
//     setToken(null);
//     localStorage.clear();
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   return useContext(AuthContext);
// }




import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
  }, []);

  const login = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', jwtToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

