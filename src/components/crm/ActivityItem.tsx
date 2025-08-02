"use client";

import { useState } from "react";
import { Activity, ACTIVITY_TYPES } from "@/types/crm";
import { cn } from "@/lib/utils";

interface ActivityItemProps {
  activity: Activity;
  className?: string;
}

export function ActivityItem({ activity, className }: ActivityItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.abs(now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `${diffInMinutes} min ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else if (diffInHours < 24 * 7) {
      return `${Math.floor(diffInHours / 24)} days ago`;
    } else {
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
    }
  };

  const formatFullDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getActivityIcon = (type: Activity["type"]) => {
    const iconMap = {
      call: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      email: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      meeting: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      proposal: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      contract: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      payment: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
      note: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      task: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      status_change: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      whatsapp: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
        </svg>
      ),
      chat: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      file_upload: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
        </svg>
      ),
      system: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    };
    return iconMap[type] || iconMap.note;
  };

  const getActivityColor = (type: Activity["type"]) => {
    const colorMap = {
      call: "bg-blue-100 text-blue-600 border-blue-200",
      email: "bg-purple-100 text-purple-600 border-purple-200",
      meeting: "bg-green-100 text-green-600 border-green-200",
      proposal: "bg-orange-100 text-orange-600 border-orange-200",
      contract: "bg-indigo-100 text-indigo-600 border-indigo-200",
      payment: "bg-emerald-100 text-emerald-600 border-emerald-200",
      note: "bg-gray-100 text-gray-600 border-gray-200",
      task: "bg-cyan-100 text-cyan-600 border-cyan-200",
      status_change: "bg-amber-100 text-amber-600 border-amber-200",
      whatsapp: "bg-green-100 text-green-600 border-green-200",
      chat: "bg-blue-100 text-blue-600 border-blue-200",
      file_upload: "bg-gray-100 text-gray-600 border-gray-200",
      system: "bg-slate-100 text-slate-600 border-slate-200",
    };
    return colorMap[type] || colorMap.note;
  };

  const getBadgeColor = (type: Activity["type"]) => {
    const colorMap = {
      call: "bg-blue-100 text-blue-800",
      email: "bg-purple-100 text-purple-800",
      meeting: "bg-green-100 text-green-800",
      proposal: "bg-orange-100 text-orange-800",
      contract: "bg-indigo-100 text-indigo-800",
      payment: "bg-emerald-100 text-emerald-800",
      note: "bg-gray-100 text-gray-800",
      task: "bg-cyan-100 text-cyan-800",
      status_change: "bg-amber-100 text-amber-800",
      whatsapp: "bg-green-100 text-green-800",
      chat: "bg-blue-100 text-blue-800",
      file_upload: "bg-gray-100 text-gray-800",
      system: "bg-slate-100 text-slate-800",
    };
    return colorMap[type] || colorMap.note;
  };

  const getFileIcon = (fileType: string) => {
    const type = fileType.toLowerCase();
    if (type === 'pdf') {
      return (
        <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8.267 14.68c-.184 0-.308.018-.372.036v1.178c.076.018.171.023.302.023.479 0 .774-.242.774-.651 0-.366-.254-.586-.704-.586zm3.487.012c-.2 0-.33.018-.407.036v2.61c.077.018.201.018.313.018.817.006 1.349-.444 1.349-1.396.006-.83-.479-1.268-1.255-1.268z"/>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM9.498 16.19c-.309.29-.765.42-1.296.42a2.23 2.23 0 0 1-.308-.018v1.426H7v-3.936A7.558 7.558 0 0 1 8.219 14c.557 0 .953.106 1.22.319.254.202.426.533.426.923-.001.392-.131.723-.367.948zm3.807 1.355c-.42.349-1.059.515-1.84.515-.468 0-.799-.03-1.024-.06v-3.917A7.947 7.947 0 0 1 11.66 14c.757 0 1.249.136 1.633.426.415.308.675.799.675 1.504 0 .763-.279 1.29-.663 1.615zM17 14.77h-1.532v.911H16.9v.734h-1.432v1.604h-.906V14.03H17v.74zM14 9h-1V4l5 5h-4z"/>
        </svg>
      );
    } else if (type === 'excel' || type.includes('sheet')) {
      return (
        <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM11.5 15.5L9 12l2.5-3.5h1.5L10.5 12L13 15.5h-1.5zM14 9h-1V4l5 5h-4z"/>
        </svg>
      );
    } else {
      return (
        <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    }
  };

  const hasExpandableContent = activity.metadata?.messageThread || 
                              activity.metadata?.fileName || 
                              activity.metadata?.participants ||
                              activity.metadata?.duration ||
                              activity.metadata?.location;

  return (
    <div className={cn("bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200", className)}>
      <div className="p-6">
        <div className="flex items-start space-x-4">
          {/* Activity icon */}
          <div className={cn(
            "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center border-2 border-white shadow-sm",
            getActivityColor(activity.type)
          )}>
            {getActivityIcon(activity.type)}
          </div>

          {/* Activity content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h4 className="text-base font-semibold text-gray-900 leading-tight">
                {activity.title}
              </h4>
              <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                <time 
                  className="text-sm text-gray-500"
                  title={formatFullDate(activity.date)}
                >
                  {formatDate(activity.date)}
                </time>
                {hasExpandableContent && (
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded"
                  >
                    <svg 
                      className={cn("w-4 h-4 transition-transform duration-200", isExpanded && "rotate-180")} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-3 mb-3">
              <span className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                getBadgeColor(activity.type)
              )}>
                {ACTIVITY_TYPES[activity.type].label}
              </span>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                {activity.userAvatar && (
                  <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-xs font-medium text-gray-600">
                    {activity.userAvatar}
                  </div>
                )}
                <span className="font-medium text-gray-700">{activity.userName}</span>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {activity.description}
            </p>

            {/* Expandable content */}
            {isExpanded && hasExpandableContent && (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 space-y-4">
                
                {/* File Upload Details */}
                {activity.metadata?.fileName && (
                  <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200">
                    <div className="flex-shrink-0">
                      {getFileIcon(activity.metadata.fileType || 'file')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm font-medium text-gray-900 truncate">
                        {activity.metadata.fileName}
                      </h5>
                      <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                        <span>{activity.metadata.fileSize}</span>
                        <span>{activity.metadata.fileType}</span>
                      </div>
                    </div>
                    <button className="flex-shrink-0 px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors">
                      Download
                    </button>
                  </div>
                )}

                {/* Chat/WhatsApp Thread */}
                {activity.metadata?.messageThread && (
                  <div className="space-y-3">
                    <h5 className="text-sm font-medium text-gray-900">
                      {activity.type === 'whatsapp' ? 'WhatsApp Messages' : 'Chat Messages'}
                    </h5>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {activity.metadata.messageThread.map((message) => (
                        <div
                          key={message.id}
                          className={cn(
                            "flex",
                            message.isIncoming ? "justify-start" : "justify-end"
                          )}
                        >
                          <div
                            className={cn(
                              "max-w-[70%] px-3 py-2 rounded-lg text-sm",
                              message.isIncoming
                                ? activity.type === 'whatsapp' 
                                  ? "bg-white border border-gray-200 text-gray-800"
                                  : "bg-gray-200 text-gray-800"
                                : activity.type === 'whatsapp'
                                  ? "bg-green-500 text-white"
                                  : "bg-blue-500 text-white"
                            )}
                          >
                            <div className="font-medium text-xs opacity-75 mb-1">
                              {message.sender}
                            </div>
                            <div>{message.message}</div>
                            <div className="text-xs opacity-75 mt-1">
                              {formatDate(message.timestamp)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Meeting/Call Details */}
                {(activity.metadata?.duration || activity.metadata?.participants || activity.metadata?.location) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    {activity.metadata.duration && (
                      <div>
                        <span className="font-medium text-gray-700">Duration:</span>
                        <span className="ml-2 text-gray-900">{activity.metadata.duration}</span>
                      </div>
                    )}
                    {activity.metadata.location && (
                      <div>
                        <span className="font-medium text-gray-700">Location:</span>
                        <span className="ml-2 text-gray-900">{activity.metadata.location}</span>
                      </div>
                    )}
                    {activity.metadata.participants && (
                      <div className="sm:col-span-2 lg:col-span-1">
                        <span className="font-medium text-gray-700">Participants:</span>
                        <span className="ml-2 text-gray-900">{activity.metadata.participants.join(', ')}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Other Metadata */}
                {(activity.metadata?.amount || activity.metadata?.previousStatus || activity.metadata?.dueDate) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                    {activity.metadata.amount && (
                      <div>
                        <span className="font-medium text-gray-700">Amount:</span>
                        <span className="ml-2 text-gray-900 font-semibold">
                          {activity.metadata.amount}
                        </span>
                      </div>
                    )}
                    {activity.metadata.previousStatus && activity.metadata.newStatus && (
                      <div>
                        <span className="font-medium text-gray-700">Status Change:</span>
                        <span className="ml-2 text-gray-900">
                          <span className="capitalize">{activity.metadata.previousStatus}</span>
                          <span className="mx-2 text-gray-400">→</span>
                          <span className="capitalize font-semibold">{activity.metadata.newStatus}</span>
                        </span>
                      </div>
                    )}
                    {activity.metadata.dueDate && (
                      <div>
                        <span className="font-medium text-gray-700">Due Date:</span>
                        <span className="ml-2 text-gray-900">
                          {new Date(activity.metadata.dueDate).toLocaleDateString("en-GB")}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}