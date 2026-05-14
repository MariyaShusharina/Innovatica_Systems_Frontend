import { MainLayout } from "@/components/MainLayout/MainLayout";
import InvestorsNumber from "@/app/components/InvestorsNumber/InvestorsNumber";
import InvestorsFiance from "@/app/components/InvestorsFinace/InvestorsFinace";

export default function Investors() {
  return (
    <MainLayout>
      <Header hasButton={true} />
      <InvestorsNumber />
      <InvestorsFiance />
    </MainLayout>
  );
}
