import { DictionaryPage } from "../../components/academy";
import { normalizeLang } from "../../lib/locale";

export default async function Dictionary({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <DictionaryPage lang={normalizeLang(lang)} />;
}
