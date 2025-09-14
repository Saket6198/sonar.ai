"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { CallHistoryList } from "@/components/dashboard/call-history-list";
import { CallDetailsView } from "@/components/dashboard/call-details-view";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PhoneCall, Phone, Clock, TrendingUp } from "lucide-react";

interface Statistics {
  totalCalls: number;
  completedCalls: number;
  avgDuration: number;
  thisMonthCalls: number;
  monthlyGrowth: number;
  successRate: number;
}

export default function CallHistoryPage() {
  const [selectedCallId, setSelectedCallId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "details">("list");
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const response = await fetch("/api/call-history?limit=1");
      if (response.ok) {
        const data = await response.json();
        setStatistics(data.statistics);
      }
    } catch (error) {
      console.error("Failed to fetch statistics:", error);
    } finally {
      setStatsLoading(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleCallSelect = (callId: string) => {
    setSelectedCallId(callId);
    setViewMode("details");
  };

  const handleBackToList = () => {
    setViewMode("list");
    setSelectedCallId(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <PhoneCall className="h-8 w-8" />
              Call History
            </h1>
            <p className="text-muted-foreground">
              View and analyze your call records and transcripts
            </p>
          </div>
        </div>

        {viewMode === "list" && (
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Calls
                </CardTitle>
                <PhoneCall className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {statsLoading ? "--" : statistics?.totalCalls || 0}
                </div>
                <p className="text-xs text-muted-foreground">All time</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Completed Calls
                </CardTitle>
                <Phone className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {statsLoading ? "--" : statistics?.completedCalls || 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  {statsLoading
                    ? "Success rate"
                    : `${statistics?.successRate || 0}% success rate`}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Avg Duration
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {statsLoading
                    ? "--"
                    : formatDuration(statistics?.avgDuration || 0)}
                </div>
                <p className="text-xs text-muted-foreground">Per call</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  This Month
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {statsLoading ? "--" : statistics?.thisMonthCalls || 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  {statsLoading
                    ? "+0% from last month"
                    : `${(statistics?.monthlyGrowth || 0) > 0 ? "+" : ""}${
                        statistics?.monthlyGrowth || 0
                      }% from last month`}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div
            className={`${
              viewMode === "details"
                ? "hidden lg:block lg:col-span-5"
                : "lg:col-span-12"
            }`}
          >
            <CallHistoryList
              onCallSelect={handleCallSelect}
              selectedCallId={selectedCallId || undefined}
            />
          </div>

          {selectedCallId && (
            <div
              className={`${
                viewMode === "details" ? "col-span-12 lg:col-span-7" : "hidden"
              }`}
            >
              <CallDetailsView
                callId={selectedCallId}
                onBack={handleBackToList}
              />
            </div>
          )}
        </div>

        {!selectedCallId && viewMode === "list" && (
          <div className="hidden lg:block">
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <PhoneCall className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">Select a Call</h3>
                <p className="text-muted-foreground text-center max-w-md">
                  Choose a call from the list to view detailed information
                  including transcript, summary, and call metadata.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
