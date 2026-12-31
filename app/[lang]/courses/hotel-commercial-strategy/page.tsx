import { HotelCommercialStrategyPage } from "../../../components/academy";
import { normalizeLang } from "../../../lib/locale";

export default async function HotelCommercialStrategy({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <HotelCommercialStrategyPage lang={normalizeLang(lang)} />;
}
