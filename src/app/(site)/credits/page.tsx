import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Image and map credits", description: "Sources and credits for imagery and map data used on this website.", alternates: { canonical: "/credits" } });

export default function CreditsPage() {
  return <article className="space-y-6"><h1>Image and map credits</h1>
    <section className="space-y-3"><h2>Jamaica map</h2><p>The introductory map uses parish boundaries from geoBoundaries (https://www.geoboundaries.org/), sourced from OpenStreetMap contributors and Wambacher, boundary ID JAM-ADM1-11528761. The boundaries were projected, converted to SVG and separated into shared borders for the animation.</p><p>The source dataset and derived map geometry are available under Creative Commons Attribution-ShareAlike 2.0 (https://creativecommons.org/licenses/by-sa/2.0/). View the source dataset (https://github.com/wmgeolab/geoBoundaries/tree/main/releaseData/gbOpen/JAM/ADM1).</p></section>
    <section className="space-y-3"><h2>Intro photographs</h2><p>Life: Monstera Production, Pexels. Critical Illness: RDNE Stock project, Pexels (https://www.pexels.com/photo/crop-black-doctor-checking-up-of-patient-6129242/). Group Coverage: Tima Miroshnichenko, Pexels. Used under the Pexels License (https://www.pexels.com/license/).</p><p>Health: Francisco Venâncio, Unsplash (https://unsplash.com/photos/M4Xloxsg0Gw), photographed in Angola, September 2018. Used under the Unsplash License (https://unsplash.com/license).</p><p>Pensions: AlisaDyson, Pixabay (https://pixabay.com/photos/couple-seniors-happy-smile-elderly-6962202/), used under the Pixabay Content License (https://pixabay.com/service/license-summary/).</p><p>These are stock photographs. The people pictured are not presented as clients, employees or endorsers. Medical photographs illustrate healthcare settings and do not identify anyone as having a particular diagnosis.</p></section>
  </article>;
}
