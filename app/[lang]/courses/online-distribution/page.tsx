import { OnlineDistributionPage } from "../../../components/academy";
import { normalizeLang } from "../../../lib/locale";

export default async function OnlineDistribution({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <OnlineDistributionPage lang={normalizeLang(lang)} />;
}
