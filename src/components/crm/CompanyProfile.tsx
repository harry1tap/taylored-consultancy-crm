"use client";

import { useState } from "react";
import { Company, Contact, Activity, INDUSTRIES, LEAD_STAGES, LANGUAGE_FLAGS, LeadStage } from "@/types/crm";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ActivityTimeline } from "./ActivityTimeline";
import { ActionButtons } from "./ActionButtons";
import { PipelineProgress } from "./PipelineProgress";
import { LeadStageManager } from "./LeadStageManager";
import { cn } from "@/lib/utils";

interface CompanyProfileProps {
  company: Company;
  contacts: Contact[];
  activities: Activity[];
}

type TabType = "overview" | "activity";

export function CompanyProfile({ company, contacts, activities }: CompanyProfileProps) {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  
  const primaryContact = contacts.find(contact => contact.isPrimary);
  const industryConfig = INDUSTRIES[company.industry];
  const stageConfig = LEAD_STAGES[company.leadStage];
  
  const handleStageChange = (newStage: LeadStage, reason?: string) => {
    console.log('Stage change:', { companyId: company.id, newStage, reason });
    // Here you would implement the actual stage change logic
    // This would typically make an API call to update the company's stage
  };
  
  const formatTimezone = (timezone: string) => {
    try {
      const now = new Date();
      const timeInZone = new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
      
      const zoneName = timezone.split('/')[1]?.replace('_', ' ') || timezone;
      return `${timeInZone} (${zoneName})`;
    } catch {
      return timezone;
    }
  };
  
  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Active now';
    if (diffInMinutes < 60) return `Active ${diffInMinutes} min ago`;
    if (diffInMinutes < 1440) return `Active ${Math.floor(diffInMinutes / 60)} hours ago`;
    return `Active ${Math.floor(diffInMinutes / 1440)} days ago`;
  };
  
  const handleAction = (action: string, data?: any) => {
    console.log('Action:', action, 'Data:', data);
    // Here you would implement the actual action handling
    // For now, we'll just log it
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  const tabs = [
    { id: "overview" as const, label: "Overview", count: null },
    { id: "activity" as const, label: "Activity", count: activities.length },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Company Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-xl font-semibold">
                    {company.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h1 className="text-2xl font-semibold text-gray-900 mb-1">
                      {company.name}
                    </h1>
                    <div className="flex items-center space-x-2">
                      <span className={cn(
                        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
                        industryConfig.color
                      )}>
                        {industryConfig.icon} {industryConfig.label}
                      </span>
                      <span className={cn(
                        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
                        stageConfig.color
                      )}>
                        {stageConfig.label}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center flex-wrap gap-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{company.city}, {company.country}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 515.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span>{company.companySize}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center flex-wrap gap-4 text-sm">
                    {/* Languages */}
                    {company.languages && company.languages.length > 0 && (
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-500">Languages:</span>
                        <div className="flex items-center space-x-1">
                          {company.languages.map(langCode => {
                            const lang = LANGUAGE_FLAGS[langCode as keyof typeof LANGUAGE_FLAGS];
                            return lang ? (
                              <span key={langCode} className="flex items-center space-x-1">
                                <span className="text-base" title={lang.name}>{lang.flag}</span>
                              </span>
                            ) : null;
                          })}
                        </div>
                      </div>
                    )}
                    
                    {/* Timezone */}
                    {company.timezone && (
                      <div className="flex items-center space-x-1 text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{formatTimezone(company.timezone)}</span>
                      </div>
                    )}
                    
                    {/* Last Activity */}
                    {company.lastActivity && (
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-green-600 text-sm font-medium">
                          {getRelativeTime(company.lastActivity)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <ActionButtons
                companyId={company.id}
                companyName={company.name}
                primaryContactName={primaryContact?.fullName}
                primaryContactEmail={primaryContact?.email}
                primaryContactPhone={primaryContact?.phone}
                onAction={handleAction}
                layout="horizontal"
              />
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-gray-200 bg-white rounded-t-lg">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "py-4 px-1 border-b-2 font-medium text-sm transition-colors",
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  )}
                >
                  {tab.label}
                  {tab.count !== null && (
                    <span className="ml-2 bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Pipeline Progress Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <PipelineProgress 
              currentStage={company.leadStage} 
              variant="full" 
              className="mb-6"
            />
            <LeadStageManager
              currentStage={company.leadStage}
              companyName={company.name}
              onStageChange={handleStageChange}
            />
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-b-lg shadow-sm border border-gray-200 border-t-0">
            {activeTab === "overview" && (
              <div className="p-6">
                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Company Details */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Details</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Website</label>
                        <p className="text-base text-gray-900 mt-1">
                          <a 
                            href={company.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 hover:underline"
                          >
                            {company.website}
                          </a>
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Phone</label>
                        <p className="text-base text-gray-900 mt-1">{company.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Email</label>
                        <p className="text-base text-gray-900 mt-1">{company.email}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Address</label>
                        <p className="text-base text-gray-900 mt-1">{company.address}</p>
                      </div>
                      {company.revenue && (
                        <div>
                          <label className="text-sm font-medium text-gray-500">Annual Revenue</label>
                          <p className="text-base text-gray-900 mt-1">{company.revenue}</p>
                        </div>
                      )}
                      <div>
                        <label className="text-sm font-medium text-gray-500">Added</label>
                        <p className="text-base text-gray-900 mt-1">{formatDate(company.createdAt)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Primary Contact */}
                  {primaryContact && (
                    <div className="bg-white rounded-lg border border-gray-200 p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Primary Contact</h3>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                            {primaryContact.firstName[0]}{primaryContact.lastName[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{primaryContact.fullName}</p>
                            <p className="text-sm text-gray-500">{primaryContact.title}</p>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Email</label>
                          <p className="text-base text-gray-900 mt-1">{primaryContact.email}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Phone</label>
                          <p className="text-base text-gray-900 mt-1">{primaryContact.phone}</p>
                        </div>
                        <div className="pt-3 flex space-x-3">
                          <Button variant="secondary" size="sm" className="text-gray-600 hover:text-gray-900">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Email
                          </Button>
                          <Button variant="secondary" size="sm" className="text-gray-600 hover:text-gray-900">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Call
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* All Contacts */}
                  {contacts.length > 1 && (
                    <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">All Contacts ({contacts.length})</h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        {contacts.map((contact) => (
                          <div key={contact.id} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="w-10 h-10 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
                              {contact.firstName[0]}{contact.lastName[0]}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2">
                                <p className="text-sm font-semibold text-gray-900">{contact.fullName}</p>
                                {contact.isPrimary && (
                                  <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                                    Primary
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-gray-500">{contact.title}</p>
                              <p className="text-xs text-gray-500">{contact.email}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  {company.description && (
                    <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                      <p className="text-base text-gray-600 leading-relaxed">
                        {company.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "activity" && (
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Activity Timeline</h3>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add Activity
                  </Button>
                </div>
                <ActivityTimeline activities={activities} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}