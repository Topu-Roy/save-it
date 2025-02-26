"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SignInForm } from "./signInForm";
import { SignInWithGoogle } from "./signInWithGoogle";
import { SignUpForm } from "./signUpForm";

export function RenderAuthCard() {
  const [value, setValue] = useState("signin");

  return (
    <Card className="w-full max-w-xl">
      <CardHeader>
        <CardTitle>Authentication</CardTitle>
        <CardDescription>Create an account or sign in</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="signin" value={value} onValueChange={setValue} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
            <TabsTrigger value="signin">Sign In</TabsTrigger>
          </TabsList>
          <TabsContent value="signup" className="space-y-3">
            <SignUpForm />
            <SignInWithGoogle />
            <div className="flex items-center justify-center">
              Already have an account?
              <Button variant={"link"} className="px-2 py-0 underline" onClick={() => setValue("signin")}>
                Sign in
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="signin" className="space-y-3">
            <SignInForm />
            <SignInWithGoogle />
            <div className="flex items-center justify-center">
              {"Don't have an account?"}
              <Button variant={"link"} className="px-2 py-0 underline" onClick={() => setValue("signup")}>
                Sign up
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
