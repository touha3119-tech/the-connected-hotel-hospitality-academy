import { RestaurantManagementPage } from "../../../components/academy";
import { normalizeLang } from "../../../lib/locale";

export default async function RestaurantManagement({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <RestaurantManagementPage lang={normalizeLang(lang)} />;
}
