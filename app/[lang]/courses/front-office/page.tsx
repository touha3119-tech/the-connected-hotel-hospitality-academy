import { FrontOfficePage } from "../../../components/academy";
import { normalizeLang } from "../../../lib/locale";

export default async function FrontOffice({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <FrontOfficePage lang={normalizeLang(lang)} />;
}
