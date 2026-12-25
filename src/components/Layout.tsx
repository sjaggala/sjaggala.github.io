import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavBar from "./NavBar";
import CookieNotice from "./CookieNotice";
import { ContactModalProvider } from "./ContactModal";

export default function Layout() {
  const { pathname } = useLocation();

  // Arriving from another page at an address like "/#work": go to that section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [pathname]);

  return (
    <ContactModalProvider>
      <a className="sr-only" href="#main">
        Skip to content
      </a>
      <NavBar />
      <main id="main">
        <Outlet />
      </main>
      <CookieNotice />
    </ContactModalProvider>
  );
}
