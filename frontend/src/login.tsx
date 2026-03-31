import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody } from "@heroui/card";
import { createRoot } from "react-dom/client";
import { Input } from "@heroui/input";
import { Checkbox } from "@heroui/checkbox";
import { Button } from "@heroui/button";
import { FrappeProvider, useFrappeAuth } from "frappe-react-sdk";
import "./index.css";

// SVG components
const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 text-default-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 12H8m0 0H6m2 0h2m4-4H8m0 0H6m2 0h2M4 6h16M4 18h16M4 6v12M20 6v12"
    />
  </svg>
);

const LockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 text-default-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 11c-1.104 0-2 .896-2 2v2h4v-2c0-1.104-.896-2-2-2zM6 11V7a6 6 0 1112 0v4"
    />
  </svg>
);

const EyeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 text-default-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M2.458 12C3.732 7.943 7.523 5 12 5s8.268 2.943 9.542 7c-1.274 4.057-5.065 7-9.542 7s-8.268-2.943-9.542-7z"
    />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 text-default-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a10.05 10.05 0 011.658-3.041M6.343 6.343A9.965 9.965 0 0112 5c4.477 0 8.268 2.943 9.542 7a10.05 10.05 0 01-1.943 3.257M3 3l18 18"
    />
  </svg>
);

const LogoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-10 w-10 text-primary"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 3v18m9-9H3"
    />
  </svg>
);

function Login() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const { login, currentUser } = useFrappeAuth();
  const [error, setError] = React.useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login({ username: email, password });
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  if (currentUser) {
    window.location.href = "/frontend";
    return null;
  }

  return (
    <div className="flex min-h-screen w-full">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://img.heroui.chat/image/dashboard?w=1600&h=1000&u=erp-modern"
          alt="ERP System"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      </div>

      {/* Login card */}
      <div className="relative z-10 flex w-full items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <Card
            shadow="lg"
            className="bg-white/90 dark:bg-background/80 backdrop-blur-md border border-white/20"
          >
            <CardBody className="p-8 space-y-6">
              {/* Branding */}
              <div className="flex flex-col items-center gap-2 mb-4">
                <LogoIcon />
                <h1 className="text-2xl font-bold">
                  Trust{" "}
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">ERP</span>
                </h1>
                <p className="text-default-500 text-sm">
                  Sign in to manage your business
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="p-3 rounded-md bg-danger/10 text-danger text-sm">
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                <Input
                  label="Email or Username"
                  placeholder="Enter your email"
                  value={email}
                  onValueChange={setEmail}
                  variant="bordered"
                  radius="sm"
                  startContent={<MailIcon />}
                  isRequired
                />

                <Input
                  label="Password"
                  placeholder="Enter your password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onValueChange={setPassword}
                  variant="bordered"
                  radius="sm"
                  startContent={<LockIcon />}
                  endContent={
                    <Button
                      type="button"
                      isIconOnly
                      variant="light"
                      size="sm"
                      onPress={() => setShowPassword((p) => !p)}
                    >
                      {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                    </Button>
                  }
                  isRequired
                />

                <div className="flex items-center justify-between">
                  <Checkbox
                    size="sm"
                    isSelected={rememberMe}
                    onValueChange={setRememberMe}
                  >
                    Remember me
                  </Checkbox>
                  <Button
                    variant="light"
                    size="sm"
                    className="p-0 text-primary"
                  >
                    Forgot password?
                  </Button>
                </div>

                <Button
                  type="submit"
                  color="primary"
                  className="w-full"
                  isLoading={loading}
                >
                  Login
                </Button>
              </form>

              {/* Footer */}
              <div className="pt-4 text-center text-default-500 text-sm">
                Don’t have an account?{" "}
                <Button
                  variant="light"
                  color="primary"
                  className="p-0 font-medium"
                >
                  Contact your administrator
                </Button>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <FrappeProvider enableSocket={false}>
    <Login />
  </FrappeProvider>
);
