"use client";

import { useState, useMemo } from "react";
import { Activity, ACTIVITY_TYPES, ActivityFilters, ActivityType } from "@/types/crm";
import { ActivityItem } from "./ActivityItem";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ActivityTimelineProps {
  activities: Activity[];
  className?: string;
  showFilters?: boolean;
}

export function ActivityTimeline({ activities, className, showFilters = true }: ActivityTimelineProps) {
  const [filters, setFilters] = useState<ActivityFilters>({});
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);

  // Filter activities based on current filters
  const filteredActivities = useMemo(() => {
    return activities.filter(activity => {
      // Type filter
      if (filters.type && activity.type !== filters.type) {
        return false;
      }
      
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesTitle = activity.title.toLowerCase().includes(searchLower);
        const matchesDescription = activity.description.toLowerCase().includes(searchLower);
        const matchesUserName = activity.userName.toLowerCase().includes(searchLower);
        
        if (!matchesTitle && !matchesDescription && !matchesUserName) {
          return false;
        }
      }
      
      // User filter
      if (filters.user && activity.userName !== filters.user) {
        return false;
      }
      
      // Date range filter
      if (filters.dateRange) {
        const activityDate = new Date(activity.date);
        const startDate = new Date(filters.dateRange.start);
        const endDate = new Date(filters.dateRange.end);
        
        if (activityDate < startDate || activityDate > endDate) {
          return false;
        }
      }
      
      return true;
    });
  }, [activities, filters]);
  
  // Get unique users for filter dropdown
  const uniqueUsers = useMemo(() => {
    const users = [...new Set(activities.map(a => a.userName))];
    return users.sort();
  }, [activities]);
  
  // Get activity type counts
  const activityTypeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    activities.forEach(activity => {
      counts[activity.type] = (counts[activity.type] || 0) + 1;
    });
    return counts;
  }, [activities]);
  
  const clearFilters = () => {
    setFilters({});
  };
  
  const hasActiveFilters = filters.search || filters.type || filters.user || filters.dateRange;

  if (activities.length === 0) {
    return (
      <div className={cn("bg-white rounded-lg border border-gray-200 p-8 text-center", className)}>
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-gray-500 text-sm">No activities recorded yet.</p>
        <p className="text-gray-400 text-xs mt-1">Activity history will appear here once you start interacting with this company.</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Activity Filters */}
      {showFilters && (
        <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-900">Activity Filters</h3>
            <div className="flex items-center space-x-2">
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-500 hover:text-gray-700 px-2 py-1 hover:bg-gray-100 rounded"
                >
                  Clear filters
                </button>
              )}
              <button
                onClick={() => setIsFilterExpanded(!isFilterExpanded)}
                className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded"
              >
                <svg 
                  className={cn("w-4 h-4 transition-transform duration-200", isFilterExpanded && "rotate-180")} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Search */}
          <div className="relative">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <Input
              className="pl-10 bg-gray-50 border-gray-200 focus:bg-white focus:border-blue-500"
              placeholder="Search activities..."
              value={filters.search || ""}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>
          
          {/* Expanded Filters */}
          {isFilterExpanded && (
            <div className="flex flex-wrap gap-3">
              {/* Activity Type Filter */}
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={!filters.type ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setFilters({ ...filters, type: undefined })}
                  className={!filters.type ? "bg-blue-600 hover:bg-blue-700 text-white" : "text-gray-600 hover:text-gray-900"}
                >
                  All Types ({activities.length})
                </Button>
                {Object.entries(ACTIVITY_TYPES).map(([type, config]) => {
                  const count = activityTypeCounts[type] || 0;
                  if (count === 0) return null;
                  
                  return (
                    <Button
                      key={type}
                      variant={filters.type === type ? "default" : "secondary"}
                      size="sm"
                      onClick={() => setFilters({ ...filters, type: type as ActivityType })}
                      className={filters.type === type ? "bg-blue-600 hover:bg-blue-700 text-white" : "text-gray-600 hover:text-gray-900"}
                    >
                      {config.label} ({count})
                    </Button>
                  );
                })}
              </div>
              
              {/* User Filter */}
              {uniqueUsers.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={!filters.user ? "default" : "secondary"}
                    size="sm"
                    onClick={() => setFilters({ ...filters, user: undefined })}
                    className={!filters.user ? "bg-green-600 hover:bg-green-700 text-white" : "text-gray-600 hover:text-gray-900"}
                  >
                    All Users
                  </Button>
                  {uniqueUsers.map(user => (
                    <Button
                      key={user}
                      variant={filters.user === user ? "default" : "secondary"}
                      size="sm"
                      onClick={() => setFilters({ ...filters, user })}
                      className={filters.user === user ? "bg-green-600 hover:bg-green-700 text-white" : "text-gray-600 hover:text-gray-900"}
                    >
                      {user}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          )}
          
          {/* Results Summary */}
          <div className="text-sm text-gray-500">
            Showing {filteredActivities.length} of {activities.length} activities
            {hasActiveFilters && " (filtered)"}
          </div>
        </div>
      )}
      
      {/* No Results */}
      {filteredActivities.length === 0 && hasActiveFilters && (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <p className="text-gray-500 text-sm mb-2">No activities match your current filters.</p>
          <p className="text-gray-400 text-xs mb-4">Try adjusting your search terms or clearing some filters.</p>
          <Button
            variant="secondary"
            size="sm"
            onClick={clearFilters}
            className="text-gray-600 hover:text-gray-900"
          >
            Clear All Filters
          </Button>
        </div>
      )}
      
      {/* Activity Timeline */}
      {filteredActivities.length > 0 && (
        <div className="space-y-4">
          {filteredActivities.map((activity) => (
            <ActivityItem key={activity.id} activity={activity} />
          ))}
        </div>
      )}
    </div>
  );
}