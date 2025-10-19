"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Sprout } from "lucide-react"

export default function SignupPage() {
  const searchParams = useSearchParams()
  const defaultRole = searchParams.get("role") === "farmer" ? "farmer" : "buyer"

  const [buyerData, setBuyerData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  })

  const [farmerData, setFarmerData] = useState({
    farmName: "",
    ownerName: "",
    email: "",
    phone: "",
    parish: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  })

  const handleBuyerSignup = (e: React.FormEvent) => {
    e.preventDefault()
    if (buyerData.password !== buyerData.confirmPassword) {
      alert("Passwords don't match!")
      return
    }
    console.log("[v0] Buyer signup:", buyerData)
  }

  const handleFarmerSignup = (e: React.FormEvent) => {
    e.preventDefault()
    if (farmerData.password !== farmerData.confirmPassword) {
      alert("Passwords don't match!")
      return
    }
    console.log("[v0] Farmer signup:", farmerData)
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

      {/* Signup Form */}
      <div className="flex-1 flex items-center justify-center p-4 bg-muted/30">
        <div className="w-full max-w-md">
          <Tabs defaultValue={defaultRole} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="buyer">Buyer</TabsTrigger>
              <TabsTrigger value="farmer">Farmer</TabsTrigger>
            </TabsList>

            {/* Buyer Signup */}
            <TabsContent value="buyer">
              <Card>
                <CardHeader>
                  <CardTitle>Create Buyer Account</CardTitle>
                  <CardDescription>Join FarmLink JA to discover fresh local produce</CardDescription>
                </CardHeader>
                <form onSubmit={handleBuyerSignup}>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="buyer-name">Full Name</Label>
                      <Input
                        id="buyer-name"
                        placeholder="John Smith"
                        value={buyerData.name}
                        onChange={(e) => setBuyerData({ ...buyerData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="buyer-email">Email</Label>
                      <Input
                        id="buyer-email"
                        type="email"
                        placeholder="you@example.com"
                        value={buyerData.email}
                        onChange={(e) => setBuyerData({ ...buyerData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="buyer-password">Password</Label>
                      <Input
                        id="buyer-password"
                        type="password"
                        value={buyerData.password}
                        onChange={(e) => setBuyerData({ ...buyerData, password: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="buyer-confirm-password">Confirm Password</Label>
                      <Input
                        id="buyer-confirm-password"
                        type="password"
                        value={buyerData.confirmPassword}
                        onChange={(e) => setBuyerData({ ...buyerData, confirmPassword: e.target.value })}
                        required
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="buyer-terms"
                        checked={buyerData.agreeToTerms}
                        onCheckedChange={(checked) => setBuyerData({ ...buyerData, agreeToTerms: checked as boolean })}
                        required
                      />
                      <label htmlFor="buyer-terms" className="text-sm text-muted-foreground leading-none">
                        I agree to the{" "}
                        <Link href="/terms" className="text-primary hover:underline">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="text-primary hover:underline">
                          Privacy Policy
                        </Link>
                      </label>
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-4">
                    <Button type="submit" className="w-full" disabled={!buyerData.agreeToTerms}>
                      Create Account
                    </Button>
                    <p className="text-sm text-center text-muted-foreground">
                      Already have an account?{" "}
                      <Link href="/login" className="text-primary hover:underline font-medium">
                        Sign in
                      </Link>
                    </p>
                  </CardFooter>
                </form>
              </Card>
            </TabsContent>

            {/* Farmer Signup */}
            <TabsContent value="farmer">
              <Card>
                <CardHeader>
                  <CardTitle>Register Your Farm</CardTitle>
                  <CardDescription>Start selling your produce directly to buyers</CardDescription>
                </CardHeader>
                <form onSubmit={handleFarmerSignup}>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="farm-name">Farm Name</Label>
                      <Input
                        id="farm-name"
                        placeholder="Green Valley Farm"
                        value={farmerData.farmName}
                        onChange={(e) => setFarmerData({ ...farmerData, farmName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="owner-name">Owner Name</Label>
                      <Input
                        id="owner-name"
                        placeholder="John Smith"
                        value={farmerData.ownerName}
                        onChange={(e) => setFarmerData({ ...farmerData, ownerName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="farmer-email">Email</Label>
                      <Input
                        id="farmer-email"
                        type="email"
                        placeholder="contact@farm.com"
                        value={farmerData.email}
                        onChange={(e) => setFarmerData({ ...farmerData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="farmer-phone">Phone Number</Label>
                      <Input
                        id="farmer-phone"
                        type="tel"
                        placeholder="876-555-0123"
                        value={farmerData.phone}
                        onChange={(e) => setFarmerData({ ...farmerData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parish">Parish</Label>
                      <Input
                        id="parish"
                        placeholder="St. Catherine"
                        value={farmerData.parish}
                        onChange={(e) => setFarmerData({ ...farmerData, parish: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="farmer-password">Password</Label>
                      <Input
                        id="farmer-password"
                        type="password"
                        value={farmerData.password}
                        onChange={(e) => setFarmerData({ ...farmerData, password: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="farmer-confirm-password">Confirm Password</Label>
                      <Input
                        id="farmer-confirm-password"
                        type="password"
                        value={farmerData.confirmPassword}
                        onChange={(e) => setFarmerData({ ...farmerData, confirmPassword: e.target.value })}
                        required
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="farmer-terms"
                        checked={farmerData.agreeToTerms}
                        onCheckedChange={(checked) =>
                          setFarmerData({ ...farmerData, agreeToTerms: checked as boolean })
                        }
                        required
                      />
                      <label htmlFor="farmer-terms" className="text-sm text-muted-foreground leading-none">
                        I agree to the{" "}
                        <Link href="/terms" className="text-primary hover:underline">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="text-primary hover:underline">
                          Privacy Policy
                        </Link>
                      </label>
                    </div>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-4">
                    <Button type="submit" className="w-full" disabled={!farmerData.agreeToTerms}>
                      Register Farm
                    </Button>
                    <p className="text-sm text-center text-muted-foreground">
                      Already registered?{" "}
                      <Link href="/login" className="text-primary hover:underline font-medium">
                        Sign in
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
