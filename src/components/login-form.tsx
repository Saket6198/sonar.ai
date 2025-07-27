"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FaApple, FaPaypal } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";

export default function LoginForm() {
    return (
        <div className="font-[Inter] flex items-center justify-center p-4">
            <Card className="w-full rounded-2xl shadow-lg w-[400px]">
                <CardContent className="p-6 space-y-6">
                    <div className="mx-auto mb-4 text-center space-y-2">
                        <h2 className="text-2xl font-bold text-center">Login</h2>
                        <p>Authorized Personnel Only</p>
                    </div>
                    {/* Login Form */}
                    <form className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                autoComplete="email"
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
                            />
                        </div>
                        <Button className="w-full" size="lg" type="submit">
                            Login
                        </Button>
                    </form>

                    <div className="text-center text-sm">
                        Don't have an account?{" "}
                        <Link href="/register" className="text-blue-600 hover:underline">
                            Register
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
