"use client";

import { signUpFormSchema } from "@/schemas/auth";
import { useSignUpWithEmailMutation } from "@/tanstack-query/hooks/auth";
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

export function SignUpForm() {
  const { mutate: signUp, isPending } = useSignUpWithEmailMutation();
  const router = useRouter();

  const form = useForm<z.infer<typeof signUpFormSchema>>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(values: z.infer<typeof signUpFormSchema>) {
    signUp(
      {
        email: values.email,
        password: values.password,
        name: values.username,
        callbackURL: "/",
      },
      {
        onSuccess(data) {
          if (data.error) {
            return customToast({
              title: "Error signing up.",
              description: "Something went wrong. Please try again.",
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
          name="username"
          render={({ field }) => (
            <FormItem>
              <Label htmlFor="sign_up_name">Name</Label>
              <FormControl>
                <Input id="sign_up_name" placeholder="Jhon Doe" {...field} />
              </FormControl>
              <FormDescription>Enter your name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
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
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <Label htmlFor="sign_up_confirm_password">Confirm Password</Label>
              <FormControl>
                <Input id="sign_up_confirm_password" type="password" placeholder="" {...field} />
              </FormControl>
              <FormDescription>Confirm your password.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="w-full" type="submit" disabled={isPending}>
          {isPending ? (
            <>
              <span>Signing up</span> <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            </>
          ) : (
            "Sign Up"
          )}
        </Button>
      </form>
    </Form>
  );
}
