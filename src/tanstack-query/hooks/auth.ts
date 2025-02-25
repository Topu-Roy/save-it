"use client";

import { useMutation } from "@tanstack/react-query";
import { signIn, signOut, signUp } from "@/lib/auth/auth-client";

export function useSignOutMutation() {
  return useMutation({
    mutationFn: async () => {
      await signOut();
    },
  });
}

export function useSignInWithGoogleMutation() {
  return useMutation({
    mutationFn: async ({ callbackURL }: { callbackURL: string }) => {
      await signIn.social({ provider: "google", callbackURL });
    },
  });
}

export function useSignInWithEmailMutation() {
  return useMutation({
    mutationFn: ({ callbackURL, email, password }: { callbackURL: string; email: string; password: string }) => {
      return signIn.email({
        callbackURL,
        email,
        password,
      });
    },
  });
}

export function useSignUpWithEmailMutation() {
  return useMutation({
    mutationFn: ({
      callbackURL,
      email,
      password,
      name,
    }: {
      callbackURL: string;
      email: string;
      password: string;
      name: string;
    }) => {
      return signUp.email({ email, password, callbackURL, name });
    },
  });
}
