import gamingGearHighFidelity from "../assets/gaming_gear/Highfidelity.png";
import ectrimsBoothHero from "../assets/ectrims_booth/Cenrifki2.png";
import sibosHero from "../assets/sibos_tote/hero.png";
import icotydeOverview from "../assets/icotyde-overview.webp";
import sftHero from "../assets/secure_file_transfer/hero.jpeg";
import lillyBoothHero from "../assets/lilly_booth/lilly.webp";
import imaavyCaregiverHero from "../assets/imaavy caregiver/2_02_1.1 Landing.png";
import tremfyaHero from "../assets/tremfya/early-diagnosis-desktop.webp";
import itpBannerFrames from "../assets/itp/banner-frames.webp";
import flarecastDesktopThumb from "../assets/Flarecast-live-site/flarecast/thumb-desktop.webp";
import flarecastMobileThumb from "../assets/Flarecast-live-site/flarecast/thumb-mobile.webp";
import icotydeDesktopThumb from "../assets/thumbnails/icotyde-desktop.webp";
import imaavyDesktopThumb from "../assets/thumbnails/imaavy-desktop.webp";
import imaavyMobileThumb from "../assets/thumbnails/imaavy-mobile.webp";
import icotydeMobileThumb from "../assets/thumbnails/icotyde-mobile.webp";
import ectrimsIvaThumb from "../assets/thumbnails/ectrims-iva.webp";
import gamingSplashThumb from "../assets/thumbnails/gaming-splash.webp";
import gamingLandingThumb from "../assets/thumbnails/gaming-landing.webp";
import gamingProductThumb from "../assets/thumbnails/gaming-product.webp";
import melodyDiscoverThumb from "../assets/melody/discover.png";
import melodyDropThumb from "../assets/melody/drop-pick-a-song.png";
import melodyAvatarThumb from "../assets/melody/avatar-editor.png";
import aarDesktopThumb from "../assets/aar/src/assets/aar/thumb-desktop.webp";
import aarMobileThumb from "../assets/aar/src/assets/aar/thumb-mobile.webp";
import tremfyaDesktopThumb from "../assets/tremfya/thumb-desktop.webp";
import tremfyaMobileThumb from "../assets/tremfya/early-diagnosis-mobile.webp";

export const heroImages = {
  "gaming-gear-highfidelity": gamingGearHighFidelity,
  "ectrims-booth-hero": ectrimsBoothHero,
  "sibos-tote-hero": sibosHero,
  "icotyde-overview": icotydeOverview,
  "sft-hero": sftHero,
  "lilly-booth-hero": lillyBoothHero,
  "imaavy-caregiver-hero": imaavyCaregiverHero,
  "tremfya-hero": tremfyaHero,
  "itp-banner-frames": itpBannerFrames,
  "flarecast-hero": flarecastDesktopThumb,
  "melody-discover": melodyDiscoverThumb,
};

export const thumbnailImages = {
  "aar-desktop": aarDesktopThumb,
  "aar-mobile": aarMobileThumb,
  "tremfya-desktop": tremfyaDesktopThumb,
  "tremfya-mobile": tremfyaMobileThumb,
  "flarecast-desktop": flarecastDesktopThumb,
  "flarecast-mobile": flarecastMobileThumb,
  "icotyde-desktop": icotydeDesktopThumb,
  "imaavy-desktop": imaavyDesktopThumb,
  "imaavy-mobile": imaavyMobileThumb,
  "icotyde-mobile": icotydeMobileThumb,
  "ectrims-iva": ectrimsIvaThumb,
  "gaming-splash": gamingSplashThumb,
  "gaming-landing": gamingLandingThumb,
  "gaming-product": gamingProductThumb,
  "melody-discover": melodyDiscoverThumb,
  "melody-drop-pick-a-song": melodyDropThumb,
  "melody-avatar-editor": melodyAvatarThumb,
};

export function getHeroImageSource(heroImage) {
  return heroImages[heroImage] || icotydeOverview;
}
