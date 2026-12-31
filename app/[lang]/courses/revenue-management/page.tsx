import { RevenueManagementPage } from "../../../components/academy";
import { normalizeLang } from "../../../lib/locale";

export default async function RevenueManagement({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <RevenueManagementPage lang={normalizeLang(lang)} />;
}
