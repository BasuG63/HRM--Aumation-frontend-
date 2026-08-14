import axios from "axios";

/*
 * ============================================================
 * HRM API CLIENT
 * ============================================================
 *
 * Backend:
 * http://localhost:8085
 *
 * All API requests from React will use this Axios instance.
 */

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:8085";

const client = axios.create({

  baseURL: API_BASE_URL,

  headers: {
    "Content-Type": "application/json"
  },

  timeout: 15000

});


/*
 * ============================================================
 * REQUEST INTERCEPTOR
 * ============================================================
 *
 * Automatically adds JWT token to every request.
 */

client.interceptors.request.use(

  (config) => {

    const token =
      localStorage.getItem("hrm_token");

    if (token) {

      config.headers.Authorization =
        `Bearer ${token}`;

    }

    return config;

  },

  (error) => {

    return Promise.reject(error);

  }

);


/*
 * ============================================================
 * RESPONSE INTERCEPTOR
 * ============================================================
 *
 * Handles authentication errors.
 */

client.interceptors.response.use(

  (response) => {

    return response;

  },

  (error) => {

    /*
     * JWT expired / invalid
     */

    if (
      error.response &&
      error.response.status === 401
    ) {

      localStorage.removeItem(
        "hrm_token"
      );

      localStorage.removeItem(
        "hrm_user"
      );

      /*
       * Redirect to login page
       */

      if (
        window.location.pathname !==
        "/login"
      ) {

        window.location.href =
          "/login";

      }

    }

    return Promise.reject(error);

  }

);


export default client;