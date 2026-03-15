import { type ReactNode } from "react";
import Register from "../../pages/Register";
import { Navigate } from "react-router-dom";
import { ACCESS_TOKEN } from "../../constants";

function RegisterAndLogout(): ReactNode {
  const token = localStorage.getItem(ACCESS_TOKEN);

  if (token) return <Navigate to="/home" />;

  return <Register />;
}

export default RegisterAndLogout;
