import { LearningPathsPage } from "../../components/academy";
import { normalizeLang } from "../../lib/locale";

export default async function LearningPaths({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <LearningPathsPage lang={normalizeLang(lang)} />;
}
