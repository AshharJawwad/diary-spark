"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Info, Menu, Settings, Zap } from "lucide-react";
import { ModeToggle } from "./ui/ModeBtn";
import { QuickSettings } from "./ui/QuickSettings";
import { InfoBtn } from "./ui/InfoBtn";
import { UserButton, useAuth } from "@clerk/nextjs";
import {
  getRegistrationStatus,
  getServerRegistrationStatus,
  subscribeRegistration,
  rememberRegistration,
} from "@/lib/browser-registration.mjs";
import LogoLink from "./LogoLink";

function NavbarAccount({ children, onSignIn, mobile = false }) {
  const { isLoaded, isSignedIn } = useAuth();
  const previousSignedIn = useRef(isSignedIn);
  useEffect(() => {
    if (!isLoaded) return;
    if (isSignedIn) rememberRegistration(true);
    if (isSignedIn && previousSignedIn.current !== true) onSignIn?.();
    previousSignedIn.current = isSignedIn;
  }, [isLoaded, isSignedIn, onSignIn]);
  // Keep the account link visible while Clerk initializes for a visitor.
  return isLoaded && isSignedIn ? (
    <UserButton
      showName
      signInUrl="/login"
      appearance={{
        elements: {
          rootBox: mobile ? { width: "100%", minWidth: 0 } : {},
          userButtonBox: {
            display: "flex",
            flexDirection: mobile ? "row-reverse" : "row",
            alignItems: "center",
            gap: mobile ? "0.5rem" : "0.75rem",
            minWidth: 0,
            maxWidth: "100%",
          },
          userButtonOuterIdentifier: {
            fontWeight: mobile ? 700 : 600,
            fontSize: mobile ? "0.9rem" : "0.975rem",
            minWidth: 0,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            color: "var(--foreground)",
          },
          avatarBox: {
            width: mobile ? "2.75rem" : "2rem",
            height: mobile ? "2.75rem" : "2rem",
            flexShrink: 0,
          },
          userButtonTrigger: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: mobile ? "left" : "flex-end",
            boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.2)",
            height: mobile ? "3.5rem" : "2.5rem",
            width: mobile ? "100%" : "10.75rem",
            maxWidth: "100%",
            paddingInline: mobile ? "0.35rem" : "0.35rem",
            borderRadius: mobile ? "10px" : "9999px",
          },
          userButtonPopoverCard: { maxWidth: "calc(100vw - 1rem)" },
        },
      }}
    />
  ) : (
    children
  );
}

export default function Navbar({ authConfigured = false }) {
  // Use the current URL so Back and Forward update the highlighted link.
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const [activeModal, setActiveModal] = useState(null);
  const registrationStatus = useSyncExternalStore(
    subscribeRegistration,
    getRegistrationStatus,
    getServerRegistrationStatus,
  );
  const accountLink =
    registrationStatus === "registered" ? (
      <Button
        nativeButton={false}
        render={<Link href="/login" prefetch={true} />}
        className="rounded-full px-5 py-1.5 text-center font-semibold"
      >
        Login
      </Button>
    ) : (
      <Button
        variant="outline"
        nativeButton={false}
        render={<Link href="/register" prefetch={true} />}
        className="rounded-full px-5 py-1.5 text-center font-semibold hover:bg-gray-300"
      >
        Register
      </Button>
    );
  const mobileAccountLink =
    registrationStatus === "registered" ? (
      <Link
        href="/login"
        prefetch={true}
        onNavigate={closeSheet}
        className="block w-full rounded-full bg-primary px-5 py-2 text-center font-semibold text-primary-foreground"
      >
        Login
      </Link>
    ) : (
      <Link
        href="/register"
        prefetch={true}
        onNavigate={closeSheet}
        className="block w-full rounded-full bg-primary px-5 py-2 text-center font-semibold text-primary-foreground"
      >
        Register
      </Link>
    );

  // Closing Sheet Component When Popup Modal Opens
  const openSheetModal = (modal) => {
    setActiveModal(modal);
    setSheetOpen(false);
  };

  return (
    <nav className="fixed top-0 z-20 h-36 w-full items-center md:h-16">
      <div className="relative flex items-center justify-between lg:justify-around pt-3 pl-3 pb-3 bg-background border-b border-b-gray-600 bg-linear-to-r from-blue-400 to-violet-600">
        {/* Use a smaller logo on phones to leave room for the menu button. */}
        <LogoLink
          width={320}
          height={52}
          className="h-10 w-60 md:h-13 md:w-80"
        />

        <ul className="hidden lg:flex items-center text-lg gap-8 font-semibold">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`${pathname === "/" ? "text-primary" : "text-gray-700 hover:text-primary/85 dark:text-gray-200"}`}
          >
            Home
          </Link>
          <Link
            href="/blog"
            aria-current={pathname === "/blog" ? "page" : undefined}
            className={`${pathname === "/blog" ? "text-primary" : "text-gray-700 hover:text-primary/85 dark:text-gray-200"}`}
          >
            Blog
          </Link>
          <Link
            href="/trivia"
            aria-current={pathname === "/trivia" ? "page" : undefined}
            className={`${pathname === "/trivia" ? "text-primary" : "text-gray-700 hover:text-primary/85 dark:text-gray-200"}`}
          >
            Trivia
          </Link>
          <Link
            href="/quest"
            aria-current={pathname === "/quest" ? "page" : undefined}
            className={`${pathname === "/quest" ? "text-primary" : "text-gray-700 hover:text-primary/85 dark:text-gray-200"}`}
          >
            Quest
          </Link>
          <Link
            href="/hubb"
            aria-current={pathname === "/hubb" ? "page" : undefined}
            className={`${pathname === "/hubb" ? "text-primary" : "text-gray-700 hover:text-primary/85 dark:text-gray-200"}`}
          >
            Hubb
          </Link>
        </ul>

        <div className="flex gap-3 mr-4">
          <div className="hidden md:flex items-center space-x-3">
            <Button className="px-2 py-1.5 w-25 h-9 font-semibold border rounded-full text-lg text-center cursor-pointer">
              <Zap className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              Spark
            </Button>
            {authConfigured ? (
              <NavbarAccount>{accountLink}</NavbarAccount>
            ) : (
              accountLink
            )}
          </div>

          {/* Mobile Navigation Side Bar */}
          <div className="flex lg:hidden">
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger
                render={
                  <Button variant="outline" className="aria-expanded:bg-none bg-input/30 hover:bg-input/30 border-input text-white cursor-pointer">
                    <Menu />
                  </Button>
                }
              />
              {sheetOpen && (
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle className="text-3xl md:text-4xl font-display font-extrabold text-primary">
                      DiarySpark
                    </SheetTitle>
                    <SheetDescription></SheetDescription>
                  </SheetHeader>
                  {/* Page Tabs */}
                  <div className="flex flex-col items-center text-xl md:text-2xl lg:text-lg gap-5 font-body font-semibold mt-12 border-b pb-8 pt-3 overflow-hidden overflow-y-scroll no-scrollbar">
                    <Link
                      href="/"
                      aria-current={pathname === "/" ? "page" : undefined}
                      className={`w-96 text-center py-2 rounded-lg ${pathname === "/" ? "text-primary bg-primary-foreground dark:bg-muted focus:ring focus:ring-violet-300" : "text-gray-700 dark:text-gray-200"}`}
                    >
                      Home
                    </Link>
                    <Link
                      href="/blog"
                      aria-current={pathname === "/blog" ? "page" : undefined}
                      className={`w-96 text-center py-2 rounded-lg ${pathname === "/blog" ? "text-primary bg-primary-foreground dark:bg-muted focus:ring focus:ring-violet-300" : "text-gray-700 dark:text-gray-200"}`}
                    >
                      Blog
                    </Link>
                    <Link
                      href="/trivia"
                      aria-current={pathname === "/trivia" ? "page" : undefined}
                      className={`w-96 text-center py-2 rounded-lg ${pathname === "/trivia" ? "text-primary bg-primary-foreground dark:bg-muted focus:ring focus:ring-violet-300" : "text-gray-700 dark:text-gray-200"}`}
                    >
                      Trivia
                    </Link>
                    <Link
                      href="/quest"
                      aria-current={pathname === "/quest" ? "page" : undefined}
                      className={`w-96 text-center py-2 rounded-lg ${pathname === "/quest" ? "text-primary bg-primary-foreground dark:bg-muted focus:ring focus:ring-violet-300" : "text-gray-700 dark:text-gray-200"}`}
                    >
                      Quest
                    </Link>
                    <Link
                      href="/hub"
                      aria-current={pathname === "/hub" ? "page" : undefined}
                      className={`w-96 text-center py-2 rounded-lg ${pathname === "/hub" ? "text-primary bg-primary-foreground dark:bg-muted focus:ring focus:ring-violet-300" : "text-gray-700 dark:text-gray-200"}`}
                    >
                      Hub
                    </Link>
                  </div>
                  <div className="flex flex-col w-full mt-12 md:mt-72 p-4">
                    <h2 className="text-2xl font-display font-semibold w-full">
                      Accessibility
                    </h2>
                    <div className="w-full z-auto">
                      {/* Mode Toggle Button */}
                      <div className="flex flex-row items-center mt-5 gap-2">
                        <ModeToggle className="w-1/3 h-9" />

                        {/* Quick Settings Button */}
                        <div className="w-1/3">
                          <Button
                            type="button"
                            size="icon"
                            aria-label="Open quick settings"
                            onClick={() => openSheetModal("settings")}
                            className="w-full h-9 relative overflow-hidden transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
                          >
                            <Settings
                              aria-hidden="true"
                              className="h-[1.2rem] w-[1.2rem] transition-all duration-300 ease-in-out"
                            />
                          </Button>
                        </div>

                        {/* Feadback & Updates Button */}
                        <div className="w-1/3">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label="Open feedback and updates"
                            onClick={() => openSheetModal("feedback")}
                            className="w-full h-9 relative overflow-hidden transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
                          >
                            <Info
                              aria-hidden="true"
                              className="h-[1.2rem] w-[1.2rem] transition-all duration-300 ease-in-out text-gray-500"
                            />
                          </Button>
                        </div>
                      </div>

                      {/* <div className="flex flex-row items-center mt-5 gap-2">
                      <ModeToggle className="w-1/3 h-9" />

                      
                      <div className="w-1/3">
                        <QuickSettings className="w-full h-9" />
                      </div>

                      
                      <div className="w-1/3">
                        <InfoBtn className="w-full h-9" />
                      </div>
                    </div> */}
                    </div>
                  </div>
                  <SheetFooter>
                    {authConfigured ? (
                      <NavbarAccount mobile onSignIn={closeSheet}>
                        {mobileAccountLink}
                      </NavbarAccount>
                    ) : (
                      mobileAccountLink
                    )}
                  </SheetFooter>
                </SheetContent>
              )}
            </Sheet>
          </div>
        </div>
      </div>
      <QuickSettings
        hideTrigger
        open={activeModal === "settings"}
        onOpenChange={(open) => {
          if (!open) setActiveModal(null);
        }}
      />
      <InfoBtn
        hideTrigger
        open={activeModal === "feedback"}
        onOpenChange={(open) => {
          if (!open) setActiveModal(null);
        }}
      />
    </nav>
  );
}
