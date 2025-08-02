"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { AddCompanyModal } from "@/components/crm/AddCompanyModal";
import { mockCompanies, mockCRMStats, getPrimaryContact } from "@/lib/mockData";
import { Company, CompanyFilters, INDUSTRIES, LEAD_STAGES, LeadStage, IndustryType } from "@/types/crm";
import { cn } from "@/lib/utils";

export default function CRMPage() {
  const [filters, setFilters] = useState<CompanyFilters>({});
  const [companies, setCompanies] = useState<Company[]>(mockCompanies);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 10;

  const filteredCompanies = companies.filter(company => {
    if (filters.leadStage && company.leadStage !== filters.leadStage) return false;
    if (filters.industry && company.industry !== filters.industry) return false;
    if (filters.search) {
      const search = filters.search.toLowerCase();
      return (
        company.name.toLowerCase().includes(search) ||
        company.city.toLowerCase().includes(search) ||
        company.industry.toLowerCase().includes(search)
      );
    }
    return true;
  });

  const stageCounts = {
    all: companies.length,
    ...Object.keys(LEAD_STAGES).reduce((acc, stage) => {
      acc[stage as LeadStage] = companies.filter(c => c.leadStage === stage).length;
      return acc;
    }, {} as Record<LeadStage, number>)
  };
  
  const industryCounts = {
    all: companies.length,
    ...Object.keys(INDUSTRIES).reduce((acc, industry) => {
      acc[industry as IndustryType] = companies.filter(c => c.industry === industry).length;
      return acc;
    }, {} as Record<IndustryType, number>)
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return date.toLocaleDateString("en-GB");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">CRM Dashboard</h1>
              <p className="text-gray-600 mt-1">
                Manage your client relationships and business pipeline
              </p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add New Company
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-6 md:grid-cols-4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Companies</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{mockCRMStats.totalCompanies}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Leads</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{mockCRMStats.leads}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Prospects</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{mockCRMStats.prospects}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Clients</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{mockCRMStats.clients}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <Input
                    className="pl-10 bg-gray-50 border-gray-200 focus:bg-white focus:border-blue-500"
                    placeholder="Search companies by name, city, or industry..."
                    value={filters.search || ""}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                {/* Industry Filters */}
                <Button
                  variant={!filters.industry ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setFilters({ ...filters, industry: undefined })}
                  className={!filters.industry ? "bg-blue-600 hover:bg-blue-700 text-white" : "text-gray-600 hover:text-gray-900"}
                >
                  All Industries ({industryCounts.all})
                </Button>
                {Object.entries(INDUSTRIES).map(([industry, config]) => {
                  const count = industryCounts[industry as IndustryType];
                  if (count === 0) return null;
                  return (
                    <Button
                      key={industry}
                      variant={filters.industry === industry ? "default" : "secondary"}
                      size="sm"
                      onClick={() => setFilters({ ...filters, industry: industry as IndustryType })}
                      className={filters.industry === industry ? "bg-purple-500 hover:bg-purple-600 text-white" : "text-gray-600 hover:text-gray-900"}
                    >
                      {config.icon} {config.label} ({count})
                    </Button>
                  );
                })}
                
                {/* Stage Filters */}
                <div className="h-4 border-l border-gray-300 mx-2" />
                <Button
                  variant={!filters.leadStage ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setFilters({ ...filters, leadStage: undefined })}
                  className={!filters.leadStage ? "bg-green-600 hover:bg-green-700 text-white" : "text-gray-600 hover:text-gray-900"}
                >
                  All Stages ({stageCounts.all})
                </Button>
                {Object.entries(LEAD_STAGES).slice(0, 4).map(([stage, config]) => {
                  const count = stageCounts[stage as LeadStage];
                  if (count === 0) return null;
                  return (
                    <Button
                      key={stage}
                      variant={filters.leadStage === stage ? "default" : "secondary"}
                      size="sm"
                      onClick={() => setFilters({ ...filters, leadStage: stage as LeadStage })}
                      className={filters.leadStage === stage ? "bg-orange-500 hover:bg-orange-600 text-white" : "text-gray-600 hover:text-gray-900"}
                    >
                      {config.label} ({count})
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Companies List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Companies ({filteredCompanies.length})</h3>
              <p className="text-sm text-gray-600 mt-1">Click on a company to view detailed information</p>
            </div>
            <div className="divide-y divide-gray-200">
              {filteredCompanies.map((company) => {
                const primaryContact = getPrimaryContact(company.id);

                return (
                  <Link key={company.id} href={`/crm/${company.id}`}>
                    <div className="p-6 hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm font-semibold">
                            {company.name.substring(0, 2).toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-3 mb-2">
                              <h4 className="text-base font-semibold text-gray-900">
                                {company.name}
                              </h4>
                              <div className="flex items-center space-x-2">
                                <span className={cn(
                                  "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
                                  INDUSTRIES[company.industry].color
                                )}>
                                  {INDUSTRIES[company.industry].icon} {INDUSTRIES[company.industry].label}
                                </span>
                                <span className={cn(
                                  "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
                                  LEAD_STAGES[company.leadStage].color
                                )}>
                                  {LEAD_STAGES[company.leadStage].label}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-6 text-sm text-gray-500">
                              <div className="flex items-center space-x-1">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>{company.city}, {company.country}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                                <span>{company.industry}</span>
                              </div>
                              {primaryContact && (
                                <div className="flex items-center space-x-1">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                  </svg>
                                  <span>{primaryContact.fullName}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="text-right">
                    <span className="block">Updated {formatDate(company.updatedAt)}</span>
                    {company.nextAction && (
                      <span className="text-xs text-blue-600 mt-1 block">📋 {company.nextAction}</span>
                    )}
                  </div>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}

              {filteredCompanies.length === 0 && (
                <div className="p-12 text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">
                    {filters.search || filters.leadStage || filters.industry
                      ? "No companies match your search criteria" 
                      : "No companies found"
                    }
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    {filters.search || filters.leadStage || filters.industry
                      ? "Try adjusting your search terms or filters"
                      : "Get started by adding your first company to the CRM"
                    }
                  </p>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add Your First Company
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}