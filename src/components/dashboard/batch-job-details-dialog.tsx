import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Phone,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  PhoneCall,
  Users,
  Calendar,
} from "lucide-react";

interface BatchJobDetailsProps {
  jobId: string;
  isOpen: boolean;
  onClose: () => void;
}

interface Recipient {
  id: string;
  phoneNumber: string;
  status: "pending" | "in_progress" | "completed" | "failed" | "cancelled";
  createdAtUnix: number;
  updatedAtUnix: number;
  conversationId?: string;
}

interface JobDetails {
  id: string;
  jobId: string;
  name: string;
  status: string;
  totalCallsScheduled: number;
  totalCallsDispatched: number;
  phoneProvider: string;
  agentName: string;
  createdAtUnix: number;
  scheduledTimeUnix: number;
  lastUpdatedAtUnix: number;
  recipients: Recipient[];
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    case "failed":
      return <XCircle className="h-4 w-4 text-red-600" />;
    case "in_progress":
      return <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />;
    case "cancelled":
      return <XCircle className="h-4 w-4 text-gray-600" />;
    default:
      return <Clock className="h-4 w-4 text-yellow-600" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
    case "failed":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
    case "in_progress":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
    case "cancelled":
      return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    default:
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
  }
};

export function BatchJobDetailsDialog({
  jobId,
  isOpen,
  onClose,
}: BatchJobDetailsProps) {
  const [details, setDetails] = useState<JobDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && jobId) {
      fetchJobDetails();
    }
  }, [isOpen, jobId]);

  const fetchJobDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/batch-calls/jobs/${jobId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch job details");
      }

      const data = await response.json();
      setDetails(data);
    } catch (err: any) {
      setError(err.message || "Failed to load job details");
    } finally {
      setLoading(false);
    }
  };

  const formatUnixTime = (unixTime: number) => {
    return new Date(unixTime * 1000).toLocaleString();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col">
        <div className="flex-shrink-0 p-6 pb-0">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <PhoneCall className="h-6 w-6 text-primary" />
              Batch Call Details
            </DialogTitle>
            <DialogDescription>
              Detailed information about your batch calling job and recipient
              status
            </DialogDescription>
          </DialogHeader>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
              <p className="text-muted-foreground">Loading job details...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="mx-6 mb-6">
            <div className="flex items-center gap-3 p-4 bg-destructive/10 text-destructive rounded-lg border border-destructive/20">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="font-medium">Failed to load details</p>
                <p className="text-sm break-words">{error}</p>
              </div>
            </div>
          </div>
        )}

        {details && (
          <div className="flex-1 min-h-0">
            <ScrollArea className="h-full px-6 pb-6">
              <div className="space-y-6">
                {/* Job Overview */}
                <Card className="border-border">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      Job Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium text-muted-foreground">
                          Campaign Name
                        </label>
                        <p className="font-semibold text-foreground break-words">
                          {details.name}
                        </p>
                      </div>
                      <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium text-muted-foreground">
                          Current Status
                        </label>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(details.status)}
                          <Badge
                            variant="secondary"
                            className={getStatusColor(details.status)}
                          >
                            {details.status.replace("_", " ").toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">
                          Total Calls Scheduled
                        </label>
                        <p className="font-semibold text-foreground text-lg">
                          {details.totalCallsScheduled}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">
                          Calls Dispatched
                        </label>
                        <p className="font-semibold text-foreground text-lg">
                          {details.totalCallsDispatched}
                        </p>
                      </div>
                      <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium text-muted-foreground">
                          Phone Provider
                        </label>
                        <p className="font-medium text-foreground capitalize break-words">
                          {details.phoneProvider}
                        </p>
                      </div>
                      <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium text-muted-foreground">
                          AI Agent
                        </label>
                        <p className="font-medium text-foreground break-words">
                          {details.agentName || "Default Agent"}
                        </p>
                      </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">
                          Created At
                        </label>
                        <p className="text-sm text-foreground">
                          {formatUnixTime(details.createdAtUnix)}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">
                          Last Updated
                        </label>
                        <p className="text-sm text-foreground">
                          {formatUnixTime(details.lastUpdatedAtUnix)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recipients */}
                <Card className="border-border">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      Recipients ({details.recipients.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {details.recipients.map((recipient, index) => (
                        <div
                          key={recipient.id || index}
                          className="flex flex-col gap-3 p-4 bg-muted/50 rounded-lg border border-border hover:bg-muted/70 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="p-2 bg-primary/10 rounded-full flex-shrink-0">
                              <Phone className="h-4 w-4 text-primary" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-foreground break-all">
                                {recipient.phoneNumber}
                              </p>
                              {recipient.conversationId && (
                                <p className="text-xs text-muted-foreground break-all">
                                  Conversation ID: {recipient.conversationId}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div className="text-left">
                              <p className="text-xs text-muted-foreground">
                                Updated
                              </p>
                              <p className="text-xs font-medium">
                                {formatUnixTime(recipient.updatedAtUnix)}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              {getStatusIcon(recipient.status)}
                              <Badge
                                variant="secondary"
                                className={`${getStatusColor(
                                  recipient.status
                                )} whitespace-nowrap`}
                              >
                                {recipient.status.replace("_", " ")}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}

                      {details.recipients.length === 0 && (
                        <div className="text-center py-12">
                          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                          <h3 className="font-medium text-foreground mb-2">
                            No recipients found
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            This job doesn't have any recipient data available.
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
