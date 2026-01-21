import * as tenantService from "@/services/tenant.service";
import Navbar from "@/components/layout/navbar";
import { notFound } from "next/navigation";

interface Props {
  children: React.ReactNode;
  params: Promise<{
    tenant: string;
  }>;
}

export const generateMetadata = async ({ params }: Props) => {
  const { tenant: tenantSlug } = await params;
  const tenant = await tenantService.getTenantBySlug(tenantSlug);
  if (!tenant) return notFound();

  return {
    title: {
      default: tenant.name,
      template: `%s | ${tenant.name}`,
    },
  };
};

export default async function TenantLayout({ children, params }: Props) {
  const { tenant: tenantSlug } = await params;

  const tenant = await tenantService.getTenantBySlug(tenantSlug);
  if (!tenant) return notFound();

  return (
    <div className="bg-gray-100 h-full min-h-screen ">
      <header>
        <Navbar tenant={tenant} />
      </header>
      <main className="p-6 ">{children}</main>
    </div>
  );
}
