"use client";

import { signInFormSchema } from "@/schemas/auth";
import { useSignInWithEmailMutation } from "@/tanstack-query/hooks/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { customToast } from "@/components/shared/custom-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SignInForm() {
  const { mutate: signIn, isPending } = useSignInWithEmailMutation();
  const router = useRouter();

  const form = useForm<z.infer<typeof signInFormSchema>>({
    resolver: zodResolver(signInFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof signInFormSchema>) {
    signIn(
      {
        email: values.email,
        password: values.password,
        callbackURL: "/",
      },
      {
        onSuccess(data) {
          if (data.error) {
            return customToast({
              title: "Error signing in.",
              description: "Invalid email or password.",
              type: "error",
              button: {
                label: "Got it",
                onClick: () => toast.dismiss(),
              },
            });
          }
        },
        onSettled() {
          router.refresh();
        },
      }
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <Label htmlFor="sign_up_email">Email</Label>
              <FormControl>
                <Input id="sign_up_email" type="email" placeholder="jhonDoe@email.com" {...field} />
              </FormControl>
              <FormDescription>Enter your email address.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <Label htmlFor="sign_up_password">Password</Label>
              <FormControl>
                <Input id="sign_up_password" type="password" placeholder="********" {...field} />
              </FormControl>
              <FormDescription>Enter a secure password.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="w-full" type="submit">
          {isPending ? (
            <>
              <span>Signing In</span>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            </>
          ) : (
            "Sign In"
          )}
        </Button>
      </form>
    </Form>
  );
}
