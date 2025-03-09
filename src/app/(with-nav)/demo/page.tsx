import heroImage from "@/assets/hero.png";
import { CloudIcon, FileIcon, FolderIcon, LockIcon, SearchIcon, Share2Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="mx-auto flex-1">
        <section className="container py-12 md:py-24 lg:py-32">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Store, share, and collaborate on files and folders
              </h1>
              <p className="text-muted-foreground md:text-xl">
                Securely store all your files in one place, access them from anywhere, and share them with anyone.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/signup">Get started for free</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#features">Learn more</Link>
                </Button>
              </div>
            </div>
            <div className="aspect-video rounded-xl border bg-muted/50 p-2">
              <Image src={heroImage} alt="Save-It dashboard preview" className="object-cover" />
            </div>
          </div>
        </section>

        <section id="features" className="container rounded-lg bg-muted/50 px-8 py-10">
          <div className="mx-auto mb-16 text-center md:max-w-[58rem]">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Everything you need to manage your files
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl">
              Save-It provides all the tools you need to store, organize, and share your files securely.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <FileIcon className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>File Storage</CardTitle>
                <CardDescription>
                  Store all your files securely in the cloud and access them from anywhere.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <FolderIcon className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Folder Organization</CardTitle>
                <CardDescription>
                  Organize your files with folders and subfolders for easy navigation.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Share2Icon className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Easy Sharing</CardTitle>
                <CardDescription>
                  {`Share files and folders with anyone, even if they don't have an account.`}
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <SearchIcon className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Powerful Search</CardTitle>
                <CardDescription>Find any file instantly with our powerful search functionality.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <LockIcon className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Advanced Security</CardTitle>
                <CardDescription>
                  Your files are protected with enterprise-grade encryption and security.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CloudIcon className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Automatic Backup</CardTitle>
                <CardDescription>
                  Never lose your important files with automatic backup and versioning.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        <section id="pricing" className="container py-12 md:py-24 lg:py-32">
          <div className="mx-auto mb-16 text-center md:max-w-[58rem]">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl">
              {`Choose the plan that's right for you, from free to premium.`}
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>Free</CardTitle>
                <div className="text-3xl font-bold">$0</div>
                <CardDescription>Perfect for personal use</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>15 GB storage</span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>Basic file sharing</span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>Mobile access</span>
                  </li>
                </ul>
              </CardContent>
              <div className="mt-auto p-6 pt-0">
                <Button className="w-full" asChild>
                  <Link href="/signup">Get started</Link>
                </Button>
              </div>
            </Card>
            <Card className="flex flex-col border-primary">
              <CardHeader>
                <CardTitle>Pro</CardTitle>
                <div className="text-3xl font-bold">$9.99</div>
                <CardDescription>Per user, per month</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>2 TB storage</span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>Advanced sharing options</span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>File versioning</span>
                  </li>
                </ul>
              </CardContent>
              <div className="mt-auto p-6 pt-0">
                <Button className="w-full" asChild>
                  <Link href="/signup">Upgrade now</Link>
                </Button>
              </div>
            </Card>
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>Enterprise</CardTitle>
                <div className="text-3xl font-bold">Custom</div>
                <CardDescription>For large organizations</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>Unlimited storage</span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>Advanced admin controls</span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>24/7 dedicated support</span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4 text-primary"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>Custom integration</span>
                  </li>
                </ul>
              </CardContent>
              <div className="mt-auto p-6 pt-0">
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/contact">Contact sales</Link>
                </Button>
              </div>
            </Card>
          </div>
        </section>

        <section className="container border-t py-12 md:py-24 lg:py-32">
          <div className="grid items-center gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Ready to get started?
              </h2>
              <p className="text-muted-foreground md:text-xl">
                Sign up for free and start storing your files in the cloud today.
              </p>
              <Button size="lg" asChild>
                <Link href="/signup">Get started for free</Link>
              </Button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted/50 lg:order-first">
              <Image
                src="/placeholder.svg?height=720&width=1280"
                alt="Save-It mobile app preview"
                width={1280}
                height={720}
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t py-6 md:py-8">
        <div className="container mx-auto flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-2">
            <CloudIcon className="h-5 w-5 text-primary" />
            <span className="text-lg font-semibold">Save-It</span>
          </div>
          <nav className="flex gap-4 md:ml-auto md:gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Terms
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </Link>
          </nav>
          <p className="text-sm text-muted-foreground md:ml-auto">
            &copy; {new Date().getFullYear()} Save-It. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
