import { Navbar } from "@/components/navbar/nav-bar";

export default function WithNavGroupLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
