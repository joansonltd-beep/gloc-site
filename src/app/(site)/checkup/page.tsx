import CheckupQuiz from '@/components/CheckupQuiz';
import {SiteSettingsProvider} from '@/components/SiteSettingsProvider';
import {getSiteSettings} from '@/lib/siteData';
import {pageMetadata} from '@/lib/seo';

export const metadata=pageMetadata({title:'Coverage & Wealth Checkup',description:'Work through your protection and retirement priorities with Joanson Baptiste James, Financial Advisor with Bulwark Insurance Agency.',alternates:{canonical:'/checkup'},robots:{index:false,follow:false}});
export default async function CheckupPage() {
  const settings=await getSiteSettings();
  return <SiteSettingsProvider whatsappNumber={settings.checkupWhatsappNumber}><CheckupQuiz/></SiteSettingsProvider>;
}
