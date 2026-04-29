import DashboardLayout from "@/components/organisms/DashboardLayout";
import SalesDashboard from "@/components/organisms/SalesDashboard";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <SalesDashboard />
    </DashboardLayout>
  );
}