import { AboutPage } from "../../components/academy";
import { normalizeLang } from "../../lib/locale";

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <AboutPage lang={normalizeLang(lang)} />;
}
