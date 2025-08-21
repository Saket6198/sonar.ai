"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FaApple, FaPaypal } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MagicCard } from "./magic-card";
import { useTheme } from "next-themes";

/**
 * Renders a credential-based login form and handles sign-in flow.
 *
 * The component displays email/password inputs and a submit button, authenticates
 * via NextAuth's credentials provider (using `signIn`), shows success/error toasts,
 * and navigates to `/dashboard` on successful login. While authenticating, the submit
 * button is disabled and shows a loading label. Also renders a notice that registration
 * is disabled.
 *
 * @returns The JSX element for the login form.
 */
export default function LoginForm() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        toast.error("Invalid credentials. Please try again.");
      } else if (result?.ok) {
        toast.success("Login successful!");
        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="flex items-center justify-center p-4">
      <MagicCard
        gradientOpacity={0.8}
        gradientFrom="#9E7AFF"
        gradientTo="#FE8BBB"
        gradientColor={
          mounted ? (theme === "dark" ? "#262626" : "#D9D9D955") : "#262626"
        }
        className="rounded-2xl shadow-lg w-[400px]"
      >
        <CardContent className="p-6 space-y-6">
          <div className="mx-auto mb-4 text-center space-y-2">
            <h2 className="text-2xl font-bold text-center">Login</h2>
            <p>Authorized Personnel Only</p>
          </div>
          {/* Login Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
            <Button
              className="w-full"
              size="lg"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <div className="text-center text-sm">
              {/* Don't have an account?{" "}
            <Link href="/signup" className="text-blue-600 hover:underline">
              Register
            </Link> */}
            Registration is currently disabled. Contact your administrator for access.
          </div>
        </CardContent>
      </MagicCard>
    </div>
  );
}
