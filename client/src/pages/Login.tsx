import type { ReactNode } from "react";
import AuthForm from "../components/auth/AuthForm";

function Login(): ReactNode {
  return <AuthForm route="/api/token/" method="login" />;
}

export default Login;
