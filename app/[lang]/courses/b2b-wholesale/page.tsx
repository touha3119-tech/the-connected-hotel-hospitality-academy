import { B2BWholesalePage } from "../../../components/academy";
import { normalizeLang } from "../../../lib/locale";

export default async function B2BWholesale({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <B2BWholesalePage lang={normalizeLang(lang)} />;
}
