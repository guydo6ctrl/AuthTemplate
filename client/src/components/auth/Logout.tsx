import { useEffect, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import api from "../../services/api";
import { REFRESH_TOKEN } from "../../constants";

function Logout(): ReactNode {
  useEffect(() => {
    const logout = async () => {
      const refresh = localStorage.getItem(REFRESH_TOKEN);
      try {
        await api.post("/api/user/logout/", { refresh });
      } catch (error) {
        console.error(error);
      } finally {
        localStorage.clear();
      }
    };
    logout();
  }, []);

  return <Navigate to="/login" />;
}

export default Logout;
