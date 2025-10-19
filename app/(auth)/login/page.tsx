"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sprout } from "lucide-react"

export default function LoginPage() {
  const [buyerEmail, setBuyerEmail] = useState("")
  const [buyerPassword, setBuyerPassword] = useState("")
  const [farmerEmail, setFarmerEmail] = useState("")
  const [farmerPassword, setFarmerPassword] = useState("")

  const handleBuyerLogin = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Buyer login:", { email: buyerEmail })
  }

  const handleFarmerLogin = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Farmer login:", { email: farmerEmail })
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <Sprout className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">FarmLink JA</span>
          </Link>
        </div>
      </header>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center p-4 bg-muted/30">
        <div className="w-full max-w-md">
          <Tabs defaultValue="buyer" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="buyer">Buyer</TabsTrigger>
              <TabsTrigger value="farmer">Farmer</TabsTrigger>
            </TabsList>

            {/* Buyer Login */}
            <TabsContent value="buyer">
              <Card>
                <CardHeader>
                  <CardTitle>Welcome Back</CardTitle>
                  <CardDescription>Sign in to your buyer account to browse fresh local produce</CardDescription>
                </CardHeader>
                <form onSubmit={handleBuyerLogin}>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="buyer-email">Email</Label>
                      <Input
                        id="buyer-email"
                        type="email"
                        placeholder="you@example.com"
                        value={buyerEmail}
                        onChange={(e) => setBuyerEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="buyer-password">Password</Label>
                        <Link href="/forgot-password" className="text-sm text-primary hover:underline">
                          Forgot password?
                        </Link>
                      </div>
                      <Input
                        id="buyer-password"
                        type="password"
                        value={buyerPassword}
                        onChange={(e) => setBuyerPassword(e.target.value)}
                        required
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-4">
                    <Button type="submit" className="w-full">
                      Sign In
                    </Button>
                    <p className="text-sm text-center text-muted-foreground">
                      Don't have an account?{" "}
                      <Link href="/signup" className="text-primary hover:underline font-medium">
                        Sign up
                      </Link>
                    </p>
                  </CardFooter>
                </form>
              </Card>
            </TabsContent>

            {/* Farmer Login */}
            <TabsContent value="farmer">
              <Card>
                <CardHeader>
                  <CardTitle>Farmer Login</CardTitle>
                  <CardDescription>Access your dashboard to manage products and connect with buyers</CardDescription>
                </CardHeader>
                <form onSubmit={handleFarmerLogin}>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="farmer-email">Email</Label>
                      <Input
                        id="farmer-email"
                        type="email"
                        placeholder="farmer@example.com"
                        value={farmerEmail}
                        onChange={(e) => setFarmerEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="farmer-password">Password</Label>
                        <Link href="/forgot-password" className="text-sm text-primary hover:underline">
                          Forgot password?
                        </Link>
                      </div>
                      <Input
                        id="farmer-password"
                        type="password"
                        value={farmerPassword}
                        onChange={(e) => setFarmerPassword(e.target.value)}
                        required
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-4">
                    <Button type="submit" className="w-full">
                      Sign In
                    </Button>
                    <p className="text-sm text-center text-muted-foreground">
                      New farmer?{" "}
                      <Link href="/signup?role=farmer" className="text-primary hover:underline font-medium">
                        Register your farm
                      </Link>
                    </p>
                  </CardFooter>
                </form>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
