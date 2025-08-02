"use client";

import { useState } from "react";
import { LeadStage, LEAD_STAGES, getNextStage, canMoveToStage } from "@/types/crm";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface LeadStageManagerProps {
  currentStage: LeadStage;
  companyName: string;
  onStageChange: (newStage: LeadStage, reason?: string) => void;
  className?: string;
}

export function LeadStageManager({ 
  currentStage, 
  companyName, 
  onStageChange, 
  className 
}: LeadStageManagerProps) {
  const [isChangingStage, setIsChangingStage] = useState(false);
  const [selectedStage, setSelectedStage] = useState<LeadStage | null>(null);
  const [lostReason, setLostReason] = useState("");
  
  const nextStage = getNextStage(currentStage);
  const stageConfig = LEAD_STAGES[currentStage];
  
  const handleQuickMoveNext = () => {
    if (nextStage) {
      onStageChange(nextStage);
    }
  };
  
  const handleStageChange = () => {
    if (selectedStage) {
      const reason = selectedStage === "Lost" ? lostReason : undefined;
      onStageChange(selectedStage, reason);
      setIsChangingStage(false);
      setSelectedStage(null);
      setLostReason("");
    }
  };
  
  const availableStages = Object.entries(LEAD_STAGES)
    .filter(([stage]) => canMoveToStage(currentStage, stage as LeadStage) && stage !== currentStage)
    .sort((a, b) => a[1].order - b[1].order);

  return (
    <div className={cn("space-y-4", className)}>
      {/* Current Stage Display */}
      <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">Current Stage</h3>
          <div className="flex items-center space-x-2 mt-1">
            <span className={cn(
              "px-2.5 py-1 rounded-full text-xs font-medium",
              stageConfig.color
            )}>
              {stageConfig.label}
            </span>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="flex items-center space-x-2">
          {nextStage && currentStage !== "Won" && currentStage !== "Lost" && (
            <Button
              size="sm"
              onClick={handleQuickMoveNext}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Move to {LEAD_STAGES[nextStage].label}
            </Button>
          )}
          
          {currentStage !== "Lost" && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsChangingStage(true)}
              className="text-gray-600 hover:text-gray-900"
            >
              Change Stage
            </Button>
          )}
        </div>
      </div>
      
      {/* Next Action Suggestion */}
      {stageConfig.nextAction && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start space-x-3">
            <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-blue-900">Suggested Next Action</h4>
              <p className="text-sm text-blue-700 mt-1">{stageConfig.nextAction}</p>
              
              {/* Action Templates based on stage */}
              <div className="mt-3 flex flex-wrap gap-2">
                {currentStage.includes("Follow Up") && (
                  <>
                    <Button size="sm" variant="secondary" className="text-blue-700 hover:text-blue-900">
                      📧 Send Follow-up Email
                    </Button>
                    <Button size="sm" variant="secondary" className="text-blue-700 hover:text-blue-900">
                      📞 Schedule Call
                    </Button>
                  </>
                )}
                
                {currentStage === "Enquiry" && (
                  <>
                    <Button size="sm" variant="secondary" className="text-blue-700 hover:text-blue-900">
                      📋 Send Qualification Form
                    </Button>
                    <Button size="sm" variant="secondary" className="text-blue-700 hover:text-blue-900">
                      📄 Send Service Overview
                    </Button>
                  </>
                )}
                
                {currentStage === "Meeting Booked" && (
                  <>
                    <Button size="sm" variant="secondary" className="text-blue-700 hover:text-blue-900">
                      📅 Prepare Meeting Agenda
                    </Button>
                    <Button size="sm" variant="secondary" className="text-blue-700 hover:text-blue-900">
                      📊 Prepare Proposal
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Stage Change Modal */}
      {isChangingStage && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
              onClick={() => setIsChangingStage(false)}
            />
            
            {/* Modal */}
            <div className="relative w-full max-w-md bg-white rounded-lg shadow-xl">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Change Lead Stage for {companyName}
                </h3>
                
                <div className="space-y-3 mb-6">
                  {availableStages.map(([stage, config]) => (
                    <label key={stage} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="leadStage"
                        value={stage}
                        checked={selectedStage === stage}
                        onChange={(e) => setSelectedStage(e.target.value as LeadStage)}
                        className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <div className="flex items-center space-x-2 flex-1">
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium",
                          config.color
                        )}>
                          {config.label}
                        </span>
                        {stage === "Lost" && (
                          <span className="text-xs text-gray-500">(Requires reason)</span>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
                
                {/* Lost Reason */}
                {selectedStage === "Lost" && (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reason for Lost Status
                    </label>
                    <select
                      value={lostReason}
                      onChange={(e) => setLostReason(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Select reason...</option>
                      <option value="Budget constraints">Budget constraints</option>
                      <option value="Decided on competitor">Decided on competitor</option>
                      <option value="Project cancelled">Project cancelled</option>
                      <option value="No response">No response</option>
                      <option value="Not ready">Not ready</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                )}
                
                {/* Actions */}
                <div className="flex items-center justify-end space-x-3">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setIsChangingStage(false);
                      setSelectedStage(null);
                      setLostReason("");
                    }}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleStageChange}
                    disabled={!selectedStage || (selectedStage === "Lost" && !lostReason)}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Update Stage
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}