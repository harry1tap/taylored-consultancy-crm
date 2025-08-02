"use client";

import { LeadStage, LEAD_STAGES, getStageProgress } from "@/types/crm";
import { cn } from "@/lib/utils";

interface PipelineProgressProps {
  currentStage: LeadStage;
  className?: string;
  variant?: "full" | "compact" | "mini";
  showLabel?: boolean;
}

export function PipelineProgress({ 
  currentStage, 
  className, 
  variant = "full",
  showLabel = true 
}: PipelineProgressProps) {
  const progress = getStageProgress(currentStage);
  const stageConfig = LEAD_STAGES[currentStage];
  
  // Define stages for progress visualization (exclude "Lost" from normal flow)
  const progressStages: LeadStage[] = [
    "Enquiry",
    "1st Follow Up", 
    "2nd Follow Up",
    "3rd Follow Up",
    "4th Follow Up",
    "5th Follow Up",
    "Meeting Booked",
    "Won"
  ];

  const currentStageIndex = progressStages.findIndex(stage => stage === currentStage);
  const isLost = currentStage === "Lost";

  if (variant === "mini") {
    return (
      <div className={cn("flex items-center space-x-2", className)}>
        <div className="w-16 bg-gray-200 rounded-full h-1.5">
          <div 
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              isLost ? "bg-red-500" : 
              currentStage === "Won" ? "bg-green-500" : 
              progress < 50 ? "bg-orange-500" : "bg-blue-500"
            )}
            style={{ width: isLost ? "100%" : `${progress}%` }}
          />
        </div>
        {showLabel && (
          <span className={cn(
            "text-xs font-medium",
            isLost ? "text-red-600" : 
            currentStage === "Won" ? "text-green-600" : 
            "text-gray-600"
          )}>
            {stageConfig.label}
          </span>
        )}
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className={cn("space-y-2", className)}>
        {showLabel && (
          <div className="flex items-center justify-between">
            <span className={cn(
              "text-sm font-medium",
              isLost ? "text-red-700" : 
              currentStage === "Won" ? "text-green-700" : 
              "text-gray-700"
            )}>
              {stageConfig.label}
            </span>
            <span className="text-xs text-gray-500">
              {isLost ? "Lost" : `${progress}%`}
            </span>
          </div>
        )}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={cn(
              "h-2 rounded-full transition-all duration-500",
              isLost ? "bg-red-500" : 
              currentStage === "Won" ? "bg-green-500" : 
              progress < 25 ? "bg-orange-500" :
              progress < 50 ? "bg-yellow-500" :
              progress < 75 ? "bg-blue-500" : "bg-green-500"
            )}
            style={{ width: isLost ? "100%" : `${progress}%` }}
          />
        </div>
      </div>
    );
  }

  // Full variant with step indicators
  return (
    <div className={cn("space-y-4", className)}>
      {showLabel && (
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-gray-900">Pipeline Progress</h4>
          <span className={cn(
            "px-2.5 py-0.5 rounded-full text-xs font-medium",
            stageConfig.color
          )}>
            {stageConfig.label}
          </span>
        </div>
      )}
      
      {isLost ? (
        <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="w-4 h-4 bg-red-500 rounded-full flex-shrink-0" />
          <span className="text-sm font-medium text-red-700">Lead Lost</span>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Progress Bar */}
          <div className="relative">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className={cn(
                  "h-3 rounded-full transition-all duration-700",
                  currentStage === "Won" ? "bg-green-500" : 
                  progress < 25 ? "bg-orange-500" :
                  progress < 50 ? "bg-yellow-500" :
                  progress < 75 ? "bg-blue-500" : "bg-green-500"
                )}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="absolute right-0 top-4 text-xs text-gray-500">
              {progress}% Complete
            </span>
          </div>
          
          {/* Stage Steps */}
          <div className="flex items-center justify-between">
            {progressStages.map((stage, index) => {
              const isActive = stage === currentStage;
              const isCompleted = index < currentStageIndex;
              
              return (
                <div key={stage} className="flex flex-col items-center space-y-1">
                  <div className={cn(
                    "w-3 h-3 rounded-full border-2 transition-all duration-300",
                    isActive ? "border-blue-500 bg-blue-500" :
                    isCompleted ? "border-green-500 bg-green-500" :
                    "border-gray-300 bg-white"
                  )} />
                  <span className={cn(
                    "text-xs font-medium text-center max-w-[4rem] leading-tight",
                    isActive ? "text-blue-600" :
                    isCompleted ? "text-green-600" :
                    "text-gray-400"
                  )}>
                    {stage === "Meeting Booked" ? "Meeting" : 
                     stage.includes("Follow Up") ? stage.replace(" Follow Up", "") :
                     stage}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      {/* Next Action */}
      {stageConfig.nextAction && (
        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start space-x-2">
            <svg className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-xs font-medium text-blue-700">Next Action:</p>
              <p className="text-xs text-blue-600 mt-1">{stageConfig.nextAction}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}