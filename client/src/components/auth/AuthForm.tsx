import { Link } from "react-router-dom";
import { useAuthForm } from "../../hooks/useAuthForm";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Alert, AlertDescription } from "../ui/alert";

type Props = {
  route: string;
  method: "login" | "register";
};

function AuthForm({ route, method }: Props) {
  const {
    email,
    setEmail,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    password,
    setPassword,
    password2,
    setPassword2,
    loading,
    handleSubmit,
    error,
  } = useAuthForm(route, method);

  const isLogin = method === "login";

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col bg-zinc-100 text-zinc-900 p-10 justify-between">
        <div className="flex items-center gap-2 font-medium text-lg">
          <div className="w-6 h-6 bg-white rounded-sm" />
          Name of Business
        </div>
        <blockquote className="space-y-2">
          <p className="text-lg leading-relaxed">"Stock quote"</p>
          <footer className="text-sm text-zinc-900">
            Sofia Davis, Head of Operations
          </footer>
        </blockquote>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              {isLogin ? "Sign in to your account" : "Create an account"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isLogin
                ? "Enter your credentials below"
                : "Enter your details below to get started"}
            </p>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-2">
            {!isLogin && (
              <div className="grid grid-cols-2 gap-2">
                <Input
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  required
                />
                <Input
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  required
                />
              </div>
            )}

            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required
            />

            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
            />

            {!isLogin && (
              <Input
                type="password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                placeholder="Confirm password"
                required
              />
            )}

            <Button type="submit" className="w-full mt-2" disabled={loading}>
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Sign in with Email"
                  : "Create account"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <Link
              to={isLogin ? "/register" : "/login"}
              className="underline underline-offset-4 hover:text-primary"
            >
              {isLogin ? "Register" : "Sign in"}
            </Link>
          </p>

          <p className="text-center text-xs text-muted-foreground">
            By continuing, you agree to our{" "}
            <Link
              to="/terms"
              className="underline underline-offset-4 hover:text-primary"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy"
              className="underline underline-offset-4 hover:text-primary"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;
