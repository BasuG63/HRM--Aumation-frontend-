import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import { authApi as realAuthApi } from "../api/endpoints";
import * as mockEndpoints from "../api/mockEndpoints";

// Use mock endpoints if VITE_USE_MOCK is enabled
const authApi = import.meta.env.VITE_USE_MOCK === "true" ? mockEndpoints.authApi : realAuthApi;


// ============================================================
// AUTH CONTEXT
// ============================================================

const AuthContext = createContext(null);


// ============================================================
// AUTH PROVIDER
// ============================================================

export function AuthProvider({ children }) {

  // ----------------------------------------------------------
  // USER STATE
  // ----------------------------------------------------------

  const [user, setUser] = useState(() => {

    try {

      const savedUser =
        localStorage.getItem("hrm_user");

      if (!savedUser) {
        return null;
      }

      return JSON.parse(savedUser);

    } catch (error) {

      console.error(
        "Failed to load saved user:",
        error
      );

      localStorage.removeItem(
        "hrm_user"
      );

      return null;
    }

  });


  // ----------------------------------------------------------
  // TOKEN STATE
  // ----------------------------------------------------------

  const [token, setToken] = useState(() => {

    return localStorage.getItem(
      "hrm_token"
    );

  });


  // ----------------------------------------------------------
  // LOADING STATE
  // ----------------------------------------------------------

  const [loading, setLoading] =
    useState(true);


  // ==========================================================
  // INITIAL AUTH CHECK
  // ==========================================================

  useEffect(() => {

    const savedToken =
      localStorage.getItem(
        "hrm_token"
      );

    const savedUser =
      localStorage.getItem(
        "hrm_user"
      );

    if (
      savedToken &&
      savedUser
    ) {

      try {

        setToken(savedToken);

        setUser(
          JSON.parse(savedUser)
        );

      } catch (error) {

        console.error(
          "Invalid saved authentication data:",
          error
        );

        logout();

      }

    }

    setLoading(false);

  }, []);


  // ==========================================================
  // LOGIN
  // ==========================================================

  const login = async (
    email,
    password
  ) => {

    try {

      const response =
        await authApi.login({
          email,
          password
        });


      const data =
        response.data;


      // ------------------------------------------------------
      // GET TOKEN
      // ------------------------------------------------------

      const receivedToken =
        data.token ||
        data.accessToken;


      if (!receivedToken) {

        throw new Error(
          "Login successful but JWT token was not received."
        );

      }


      // ------------------------------------------------------
      // CREATE USER OBJECT
      // ------------------------------------------------------

      const loggedInUser = {

        id:
          data.id ??
          data.userId ??
          null,

        email:
          data.email ??
          email,

        role:
          data.role ??
          "EMPLOYEE"

      };


      // ------------------------------------------------------
      // SAVE TOKEN
      // ------------------------------------------------------

      localStorage.setItem(
        "hrm_token",
        receivedToken
      );


      // ------------------------------------------------------
      // SAVE USER
      // ------------------------------------------------------

      localStorage.setItem(
        "hrm_user",
        JSON.stringify(
          loggedInUser
        )
      );


      // ------------------------------------------------------
      // UPDATE STATE
      // ------------------------------------------------------

      setToken(
        receivedToken
      );

      setUser(
        loggedInUser
      );


      return {
        success: true,
        user: loggedInUser,
        token: receivedToken
      };


    } catch (error) {

      console.error(
        "Login failed:",
        error
      );

      throw error;

    }

  };


  // ==========================================================
  // LOGOUT
  // ==========================================================

  const logout = () => {

    localStorage.removeItem(
      "hrm_token"
    );

    localStorage.removeItem(
      "hrm_user"
    );

    setToken(null);

    setUser(null);

  };


  // ==========================================================
  // AUTHENTICATION STATUS
  // ==========================================================

  const isAuthenticated =
    Boolean(token);


  // ==========================================================
  // ROLE
  // ==========================================================

  const role =
    user?.role || null;


  // ==========================================================
  // EMPLOYEE CHECK
  // ==========================================================

  const isEmployee =
    role === "EMPLOYEE";


  // ==========================================================
  // HR CHECK
  // ==========================================================

  const isHr =
    role === "HR";


  // ==========================================================
  // CONTEXT VALUE
  // ==========================================================

  const value = {

    user,

    token,

    loading,

    isAuthenticated,

    role,

    isEmployee,

    isHr,

    login,

    logout

  };


  // ==========================================================
  // LOADING SCREEN
  // ==========================================================

  if (loading) {

    return (

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Arial, sans-serif"
        }}
      >

        Loading HRM...

      </div>

    );

  }


  // ==========================================================
  // PROVIDER
  // ==========================================================

  return (

    <AuthContext.Provider
      value={value}
    >

      {children}

    </AuthContext.Provider>

  );

}


// ============================================================
// USE AUTH HOOK
// ============================================================

export function useAuth() {

  const context =
    useContext(
      AuthContext
    );


  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );

  }


  return context;

}


export default AuthContext;