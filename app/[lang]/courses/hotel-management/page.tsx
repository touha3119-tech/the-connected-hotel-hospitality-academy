import { HotelManagementPage } from "../../../components/academy";
import { normalizeLang } from "../../../lib/locale";

export default async function HotelManagement({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <HotelManagementPage lang={normalizeLang(lang)} />;
}
