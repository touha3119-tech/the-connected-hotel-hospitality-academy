import { CoursesPage } from "../../components/academy";
import { normalizeLang } from "../../lib/locale";

export default async function CoursesIndex({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <CoursesPage lang={normalizeLang(lang)} />;
}
