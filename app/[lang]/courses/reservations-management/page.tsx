import { ReservationsManagementPage } from "../../../components/academy";
import { normalizeLang } from "../../../lib/locale";

export default async function ReservationsManagement({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ReservationsManagementPage lang={normalizeLang(lang)} />;
}
