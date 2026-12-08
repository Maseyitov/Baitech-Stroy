import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";
import PageScope from "@/components/motion/PageScope";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { useRouteHandle } from "@/hooks/useRouteHandle";
import LeadModalProvider from "@/components/forms/LeadModal";
import ContactDock from "./ContactDock";
import CookieBanner from "./CookieBanner";
import Header from "./Header";
import Footer from "./Footer";
import PageLoader from "./PageLoader";

export default function Layout() {
  const { pathname } = useLocation();
  // Маршрут может попросить скрыть футер: { handle: { hideFooter: true } }
  const { hideFooter, hideHeader, footerMobileOnly } = useRouteHandle();

  return (
    <SmoothScroll>
      <LeadModalProvider>
      {!hideHeader && <Header />}
      {/* Плавный переход между страницами */}
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className={hideHeader ? undefined : "pt-[60px]"}
      >
        <PageScope path={pathname}>
          <Outlet />
        </PageScope>
      </motion.main>
      {!hideFooter && (
        <div className={footerMobileOnly ? "lg:hidden" : undefined}>
          <Footer />
        </div>
      )}
      <ContactDock />
      <CookieBanner />
      <ScrollRestoration />
      <PageLoader />
      </LeadModalProvider>
    </SmoothScroll>
  );
}
