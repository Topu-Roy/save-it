"use client";

import { DEFAULT_FALLBACK_IMAGE_URL } from "@/assets/constants/fallback-image";
import { User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "@/lib/auth/auth-client";
import { Loading } from "@/components/shared/loading";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SignOutBtn } from "./sign-out-btn";

export function UserIcon() {
  const { data: session, isPending } = useSession();

  return (
    <>
      {isPending ? (
        <Loading />
      ) : session?.user.id ? (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon" className="rounded-full">
              {session.user.image ? (
                <Avatar>
                  <AvatarImage src={session.user.image} />
                  <AvatarFallback>
                    {session.user.name
                      ?.split(" ")
                      .map(word => word[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              ) : (
                <User className="h-[1.2rem] w-[1.2rem]" />
              )}

              <span className="sr-only">User menu</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent>
            <div className="flex flex-col items-center justify-center gap-2">
              <Image
                src={session?.user.image ?? DEFAULT_FALLBACK_IMAGE_URL}
                alt="avatar"
                width={100}
                height={100}
                className="aspect-square rounded-full ring-1 ring-primary"
              />

              <p className="font-semibold text-primary">{session?.user.name}</p>
              <p className="text-muted-foreground">{session?.user.email}</p>
              <SignOutBtn />
            </div>
          </PopoverContent>
        </Popover>
      ) : (
        <Link href="/sign-in">
          <Button>Sign In</Button>
        </Link>
      )}
    </>
  );
}
