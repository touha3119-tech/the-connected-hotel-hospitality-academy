import { ForecastingBusinessAnalysisPage } from "../../../components/academy";
import { normalizeLang } from "../../../lib/locale";

export default async function ForecastingBusinessAnalysis({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ForecastingBusinessAnalysisPage lang={normalizeLang(lang)} />;
}
