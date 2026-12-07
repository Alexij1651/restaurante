import "@/app/globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { MainMenu, MenuLink, ThemeToggle } from "@/components/simpleui";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'Cassatta',
  description: 'Gestión de camareros, mesas y productos',
  manifest: '/manifest.json?v0.1',
  icons: { apple: '/icons/icon-192x192.png' },
  appleWebApp: { capable: true, title: 'Cassatta' },
};

export default function RootLayout({ children }) {
  return (
    <html
      suppressHydrationWarning
      lang="es"
      className="antialiased scrollbar-gutter-stable"
    >
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`} >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} enableColorScheme>

          <Header />

          <main className="mt-20 container mx-auto grow px-6 py-4">
            {children}
          </main>

          <Footer />

          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}


function Header() {

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-stone-200 bg-white/85 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/85">
      <div className="mx-auto flex h-20 items-center justify-between px-4 sm:px-6">
        <Logo />

        <div className="flex gap-2 items-center">
          <ThemeToggle />
          <MainMenu>
            <MenuLink href="/camareros">Camareros</MenuLink>
            <MenuLink href="/mesas">Mesas</MenuLink>
            <MenuLink href="/productos">Productos</MenuLink>
          </MainMenu>
        </div>
      </div>
    </nav>
  );
}


const Logo = () => (
  <Link
    href="/"
    className="group flex items-center gap-3">

    <Image
      src="/logo.svg"
      height={44}
      width={44}
      alt="Cassatta"
      loading="eager"
      className="size-11 transition-transform duration-300 group-hover:-rotate-6"
    />

    <span className="hidden italic sm:block text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100 font-serif">
      Cassatta
    </span>
  </Link>
)



async function Footer() {
  'use cache'
  return (
    <footer className="flex justify-between px-4 text-slate-500 bg-slate-200 dark:bg-slate-900 ">
      <div><a href="https://github.com/alexij1651"> &copy; Alexij1651 </a></div>
      <p>{new Date().getFullYear()} </p>
    </footer>
  )
}