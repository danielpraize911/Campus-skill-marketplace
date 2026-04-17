import { useState, useEffect } from "react";
import api, { tokenManager } from "../utils/api.js";
import { AuthContext } from "./AuthContextCreate.jsx";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const savedToken = tokenManager.getToken();
    if (savedToken) {
      setToken(savedToken);
      // Optionally fetch current user data
      fetchCurrentUser(savedToken);
    } else {
      setLoading(false);
    }
  }, []);

  // Fetch current user from backend
  const fetchCurrentUser = async () => {
    try {
      const response = await api.auth.getMe();
      setUser(response.user || response.data);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch current user:", err);
      // Token might be invalid, clear it
      tokenManager.removeToken();
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Register new user
  const register = async (firstName, lastName, email, password, role) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.auth.register({
        firstName,
        lastName,
        email,
        password,
        role,
      });

      // Save token
      tokenManager.setToken(response.token);
      setToken(response.token);
      setUser(response.user);

      return response;
    } catch (err) {
      const errorMessage = err.message || "Registration failed";
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Login user
  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.auth.login(email, password);

      // Save token
      tokenManager.setToken(response.token);
      setToken(response.token);
      setUser(response.user);

      return response;
    } catch (err) {
      const errorMessage = err.message || "Login failed";
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Logout user
  const logout = async () => {
    try {
      setLoading(true);

      // Call logout endpoint (optional)
      try {
        await api.auth.logout();
      } catch {
        // Endpoint might fail, but we still want to logout locally
      }

      // Clear local state
      tokenManager.removeToken();
      setToken(null);
      setUser(null);
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  // Update user profile
  const updateUser = async (updates) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.users.update(user.id, updates);
      const updatedUser = response.user || response.data;

      setUser(updatedUser);
      return response;
    } catch (err) {
      const errorMessage = err.message || "Update failed";
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Check if user is authenticated
  const isAuthenticated = !!token && !!user;

  // Check if user has specific role
  const hasRole = (role) => {
    if (Array.isArray(role)) {
      return role.includes(user?.role);
    }
    return user?.role === role;
  };

  // Context value
  const value = {
    // Auth state
    user,
    token,
    loading,
    error,
    isAuthenticated,

    // Auth methods
    register,
    login,
    logout,
    updateUser,

    // Utility methods
    hasRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
