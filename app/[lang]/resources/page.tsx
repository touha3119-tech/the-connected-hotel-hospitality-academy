import { ResourcesPage } from "../../components/academy";
import { normalizeLang } from "../../lib/locale";

export default async function Resources({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ResourcesPage lang={normalizeLang(lang)} />;
}
