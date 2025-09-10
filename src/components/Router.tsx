import { useState, useEffect } from "react";
import { HeroSection } from "./HeroSection";
import { PreviewSection } from "./PreviewSection";
import { FeaturesSection } from "./FeaturesSection";
import { AboutSection } from "./AboutSection";
import { Footer } from "./Footer";
import { TempleSearchPage } from "./TempleSearchPage";
import { DevotionalStoriesPage } from "./DevotionalStoriesPage";
import { HelpCenterPage } from "./HelpCenterPage";
import { ContactUsPage } from "./ContactUsPage";
import { PrivacyPolicyPage } from "./PrivacyPolicyPage";
import { TermsOfServicePage } from "./TermsOfServicePage";
import { PageWrapper } from "./PageWrapper";
import { BackToHome } from "./BackToHome";
import { CountdownTimer } from "./CountdownTimer";
import { Toaster } from "./ui/sonner";

export function Router() {
  const [currentPath, setCurrentPath] = useState("/");
  const [showCountdown, setShowCountdown] = useState(false);

  useEffect(() => {
    // Check if website should show countdown
    const releaseTime = new Date("2025-09-10T17:01:00").getTime();
    const now = new Date().getTime();
    
    if (now < releaseTime) {
      setShowCountdown(true);
    }

    // Simple client-side routing
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.href && target.href.includes(window.location.origin)) {
        e.preventDefault();
        const path = target.pathname;
        setCurrentPath(path);
        window.history.pushState(null, "", path);
      }
    };

    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    document.addEventListener('click', handleClick);
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const renderPage = () => {
    const isHomePage = currentPath === "/";
    
    switch (currentPath) {
      case "/temple-search":
        return (
          <PageWrapper>
            {!isHomePage && <BackToHome />}
            <TempleSearchPage />
          </PageWrapper>
        );
      case "/devotional-stories":
        return (
          <PageWrapper>
            {!isHomePage && <BackToHome />}
            <DevotionalStoriesPage />
          </PageWrapper>
        );
      case "/help-center":
        return (
          <PageWrapper>
            {!isHomePage && <BackToHome />}
            <HelpCenterPage />
          </PageWrapper>
        );
      case "/contact-us":
        return (
          <PageWrapper>
            {!isHomePage && <BackToHome />}
            <ContactUsPage />
          </PageWrapper>
        );
      case "/privacy-policy":
        return (
          <PageWrapper>
            {!isHomePage && <BackToHome />}
            <PrivacyPolicyPage />
          </PageWrapper>
        );
      case "/terms-of-service":
        return (
          <PageWrapper>
            {!isHomePage && <BackToHome />}
            <TermsOfServicePage />
          </PageWrapper>
        );
      default:
        return (
          <PageWrapper showBackButton={false}>
            <HeroSection />
            <PreviewSection />
            <FeaturesSection />
            <AboutSection />
          </PageWrapper>
        );
    }
  };

  // Show countdown timer if before release time
  if (showCountdown) {
    return <CountdownTimer />;
  }

  return (
    <div className="min-h-screen">
      {renderPage()}
      <Footer />
      <Toaster />
    </div>
  );
}