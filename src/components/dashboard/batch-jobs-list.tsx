"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Play,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
} from "lucide-react";
import { BatchJobDetailsDialog } from "./batch-job-details-dialog";

interface BatchJob {
  id: string;
  jobId: string;
  name: string;
  groupId: string;
  status: "pending" | "in_progress" | "completed" | "failed" | "cancelled";
  totalCallsScheduled: number;
  totalCallsDispatched: number;
  createdAt: string;
  scheduledTimeUnix?: number;
}

interface BatchJobsListProps {
  jobs: BatchJob[];
}

export function BatchJobsList({ jobs }: BatchJobsListProps) {
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "in_progress":
        return <Play className="h-4 w-4 text-blue-500" />;
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />;
      case "cancelled":
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "in_progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "failed":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      case "cancelled":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  if (jobs.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-10">
          <Play className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">No batch jobs yet</h3>
          <p className="text-muted-foreground text-center">
            Start your first batch calling campaign from the Groups tab
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {jobs.map((job) => (
        <Card key={job.id}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                {getStatusIcon(job.status)}
                {job.name}
              </CardTitle>
              <Badge className={getStatusColor(job.status)}>
                {job.status.replace("_", " ")}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Job ID: {job.jobId} • Created{" "}
              {new Date(job.createdAt).toLocaleString()}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium text-muted-foreground">
                  Calls Scheduled
                </span>
                <span className="font-semibold text-lg">
                  {job.totalCallsScheduled}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium text-muted-foreground">
                  Calls Dispatched
                </span>
                <span className="font-semibold text-lg">
                  {job.totalCallsDispatched}
                </span>
              </div>
              {job.scheduledTimeUnix && (
                <div className="col-span-full flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm font-medium text-muted-foreground">
                    Scheduled for
                  </span>
                  <span className="font-medium text-sm">
                    {new Date(job.scheduledTimeUnix * 1000).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedJobId(job.id)}
                className="flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Eye className="h-4 w-4" />
                View Details
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      <BatchJobDetailsDialog
        jobId={selectedJobId || ""}
        isOpen={!!selectedJobId}
        onClose={() => setSelectedJobId(null)}
      />
    </div>
  );
}
