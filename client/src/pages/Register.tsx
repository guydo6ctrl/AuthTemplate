import type { ReactNode } from "react";
import AuthForm from "../components/auth/AuthForm";

function Register(): ReactNode {
  return <AuthForm route="/api/user/register/" method="register" />;
}

export default Register;
