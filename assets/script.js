
/*
  SITE CONFIGURATION
  1. Replace META_PIXEL_ID with your Meta Pixel ID before publishing.
  2. Meta Pixel is only loaded after the visitor accepts analytics/advertising cookies.
*/
const SITE_CONFIG = {
  metaPixelId: "REPLACE_WITH_YOUR_META_PIXEL_ID",
  appDownloadUrl: "https://indriver.onelink.me/X6vF/39yoh5ph",
  whatsappUrl: "https://wa.me/233274957270?text=Hello%2C%20I%27m%20interested%20in%20registering%20my%20car%20on%20inDrive.%20Please%20assist%20me%20with%20the%20registration%20process."
};

document.querySelectorAll("[data-app-download]").forEach((link) => {
  link.href = SITE_CONFIG.appDownloadUrl;
  link.addEventListener("click", () => {
    if (typeof window.fbq === "function") window.fbq("trackCustom", "AppDownloadClick");
  });
});

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = SITE_CONFIG.whatsappUrl;
  link.addEventListener("click", () => {
    if (typeof window.fbq === "function") window.fbq("trackCustom", "WhatsAppClick");
  });
});

const menuButton = document.querySelector(".mobile-menu");
const navLinks = document.querySelector(".nav-links");
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

function loadMetaPixel() {
  const id = SITE_CONFIG.metaPixelId;
  if (!id || id === "REPLACE_WITH_YOUR_META_PIXEL_ID" || window.fbq) return;
  !function(f,b,e,v,n,t,s) {
    if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', id);
  window.fbq('track', 'PageView');
}

const consentBanner = document.querySelector("[data-consent-banner]");
const consentKey = "indrive_site_tracking_consent";
const savedConsent = localStorage.getItem(consentKey);
if (savedConsent === "accepted") {
  loadMetaPixel();
} else if (!savedConsent && consentBanner) {
  consentBanner.style.display = "block";
}
document.querySelectorAll("[data-consent-accept]").forEach((button) => {
  button.addEventListener("click", () => {
    localStorage.setItem(consentKey, "accepted");
    if (consentBanner) consentBanner.style.display = "none";
    loadMetaPixel();
  });
});
document.querySelectorAll("[data-consent-reject]").forEach((button) => {
  button.addEventListener("click", () => {
    localStorage.setItem(consentKey, "rejected");
    if (consentBanner) consentBanner.style.display = "none";
  });
});
