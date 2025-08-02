"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CompanyProfile } from "@/components/crm/CompanyProfile";
import { 
  getCompanyById, 
  getContactsByCompanyId, 
  getActivitiesByCompanyId 
} from "@/lib/mockData";

export default function CompanyPage() {
  const params = useParams();
  const router = useRouter();
  const companyId = params.id as string;

  const company = getCompanyById(companyId);
  const contacts = getContactsByCompanyId(companyId);
  const activities = getActivitiesByCompanyId(companyId);

  if (!company) {
    return (
      <div className="space-y-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link href="/crm" className="hover:text-foreground">
            CRM
          </Link>
          <span>›</span>
          <span>Company Not Found</span>
        </nav>

        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-foreground mb-2">Company Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The company you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Button onClick={() => router.push("/crm")}>
            ← Back to CRM
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
        <Link href="/crm" className="hover:text-foreground">
          CRM
        </Link>
        <span>›</span>
        <span className="text-foreground">{company.name}</span>
      </nav>

      {/* Back Button */}
      <div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => router.back()}
          className="mb-4"
        >
          ← Back
        </Button>
      </div>

      {/* Company Profile */}
      <CompanyProfile 
        company={company}
        contacts={contacts}
        activities={activities}
      />
    </div>
  );
}