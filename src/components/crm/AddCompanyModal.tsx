"use client";

import { useState } from "react";
import { Company, LANGUAGE_FLAGS, LeadStage, IndustryType } from "@/types/crm";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

interface AddCompanyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (company: Omit<Company, 'id' | 'createdAt' | 'updatedAt'>) => void;
  className?: string;
}

const COMPANY_SIZES = [
  "1-10 employees",
  "11-50 employees", 
  "51-100 employees",
  "101-500 employees",
  "501-1000 employees",
  "1000+ employees"
];

const REVENUE_RANGES = [
  "Under £100K",
  "£100K - £500K",
  "£500K - £1M", 
  "£1M - £5M",
  "£5M - £10M",
  "£10M - £50M",
  "£50M+"
];

const TIMEZONES = [
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "America/New_York",
  "America/Los_Angeles"
];

export function AddCompanyModal({ isOpen, onClose, onSubmit, className }: AddCompanyModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    leadStage: "Enquiry" as LeadStage,
    industry: "Medical Devices" as IndustryType,
    city: "",
    country: "",
    address: "",
    website: "",
    phone: "",
    email: "",
    companySize: "",
    revenue: "",
    description: "",
    languages: [] as string[],
    timezone: "Europe/London",
    lastActivity: new Date().toISOString(),
    nextAction: "Send initial response and qualification questions",
    stageHistory: [{
      stage: "Enquiry" as LeadStage,
      enteredAt: new Date().toISOString()
    }]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = "Company name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.country.trim()) newErrors.country = "Country is required";
    if (!formData.industry) newErrors.industry = "Industry is required";
    if (!formData.companySize) newErrors.companySize = "Company size is required";
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      handleClose();
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors({ submit: "Failed to create company. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: "",
      leadStage: "Enquiry" as LeadStage,
      industry: "Medical Devices" as IndustryType,
      city: "",
      country: "",
      address: "",
      website: "",
      phone: "",
      email: "",
      companySize: "",
      revenue: "",
      description: "",
      languages: [] as string[],
      timezone: "Europe/London",
      lastActivity: new Date().toISOString(),
      nextAction: "Send initial response and qualification questions",
      stageHistory: [{
        stage: "Enquiry" as LeadStage,
        enteredAt: new Date().toISOString()
      }]
    });
    setErrors({});
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={handleClose}
        />
        
        <div className={cn(
          "relative w-full max-w-2xl bg-white rounded-lg shadow-xl",
          className
        )}>
          <form onSubmit={handleSubmit} className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Add New Company</h2>
              <button
                type="button"
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {errors.submit && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">{errors.submit}</p>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name *
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className={errors.name ? "border-red-300 focus:border-red-500" : ""}
                  placeholder="Enter company name"
                />
                {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone *
                </label>
                <Input
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className={errors.phone ? "border-red-300 focus:border-red-500" : ""}
                  placeholder="+44 20 1234 5678"
                />
                {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={errors.email ? "border-red-300 focus:border-red-500" : ""}
                  placeholder="hello@company.com"
                />
                {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City *
                </label>
                <Input
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  className={errors.city ? "border-red-300 focus:border-red-500" : ""}
                  placeholder="London"
                />
                {errors.city && <p className="text-red-600 text-xs mt-1">{errors.city}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Country *
                </label>
                <Input
                  value={formData.country}
                  onChange={(e) => handleInputChange("country", e.target.value)}
                  className={errors.country ? "border-red-300 focus:border-red-500" : ""}
                  placeholder="United Kingdom"
                />
                {errors.country && <p className="text-red-600 text-xs mt-1">{errors.country}</p>}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 mt-6">
              <Button
                type="button"
                variant="secondary"
                onClick={handleClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isSubmitting ? "Creating..." : "Create Company"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}