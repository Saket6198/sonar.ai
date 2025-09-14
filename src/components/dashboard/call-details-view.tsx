"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  User,
  Bot,
  Calendar,
  Timer,
  MessageSquare,
  FileText,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface TranscriptMessage {
  role: "agent" | "user";
  message: string;
  _id?: string;
}

interface CallDetails {
  id: string;
  status: string;
  conversationId: string;
  agentId: string;
  direction: "inbound" | "outbound";
  agentNumber: string;
  externalNumber: string;
  callDuration: number;
  terminationReason: string;
  summary: string;
  title: string;
  transcript: TranscriptMessage[];
  isBatchCall: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CallDetailsViewProps {
  callId: string;
  onBack: () => void;
}

export function CallDetailsView({ callId, onBack }: CallDetailsViewProps) {
  const [details, setDetails] = useState<CallDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (callId) {
      fetchCallDetails();
    }
  }, [callId]);

  const fetchCallDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/call-history/${callId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch call details");
      }

      const data = await response.json();
      setDetails(data);
    } catch (err: any) {
      setError(err.message || "Failed to load call details");
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "done":
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "failed":
      case "error":
        return <XCircle className="h-5 w-5 text-red-600" />;
      case "in_progress":
      case "active":
        return <Phone className="h-5 w-5 text-blue-600 animate-pulse" />;
      default:
        return <Clock className="h-5 w-5 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "done":
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "failed":
      case "error":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      case "in_progress":
      case "active":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
    }
  };

  const getDirectionIcon = (direction: string) => {
    return direction === "inbound" ? (
      <PhoneIncoming className="h-5 w-5 text-blue-600" />
    ) : (
      <PhoneOutgoing className="h-5 w-5 text-green-600" />
    );
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const formatPhoneNumber = (number: string) => {
    if (number.startsWith("+91")) {
      return number.replace("+91", "+91 ");
    }
    if (number.startsWith("+1")) {
      return number.replace("+1", "+1 ");
    }
    return number;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading call details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive/20">
        <CardContent className="flex items-center gap-3 p-6 text-destructive">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <div>
            <p className="font-medium">Failed to load call details</p>
            <p className="text-sm">{error}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchCallDetails}
              className="mt-2"
            >
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!details) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <PhoneCall className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="font-medium text-foreground mb-2">No call selected</h3>
          <p className="text-sm text-muted-foreground">
            Select a call from the list to view details
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to List
        </Button>
        <div className="flex items-center gap-2">
          {getDirectionIcon(details.direction)}
          <h1 className="text-2xl font-bold">
            {details.title || "Call Details"}
          </h1>
          {details.isBatchCall && (
            <Badge
              variant="secondary"
              className="bg-purple-100 text-purple-800"
            >
              Batch Call
            </Badge>
          )}
        </div>
      </div>

      {/* Call Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PhoneCall className="h-5 w-5 text-primary" />
            Call Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Status
              </label>
              <div className="flex items-center gap-2">
                {getStatusIcon(details.status)}
                <Badge
                  variant="secondary"
                  className={getStatusColor(details.status)}
                >
                  {details.status.toUpperCase()}
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Direction
              </label>
              <div className="flex items-center gap-2">
                {getDirectionIcon(details.direction)}
                <span className="font-medium capitalize">
                  {details.direction}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Duration
              </label>
              <div className="flex items-center gap-2">
                <Timer className="h-4 w-4 text-primary" />
                <span className="font-medium">
                  {formatDuration(details.callDuration)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                External Number
              </label>
              <p className="font-medium">
                {formatPhoneNumber(details.externalNumber)}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Agent Number
              </label>
              <p className="font-medium">
                {formatPhoneNumber(details.agentNumber)}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Termination Reason
              </label>
              <p className="font-medium text-sm">{details.terminationReason}</p>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Created At
              </label>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="text-sm">
                  {new Date(details.createdAt).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Conversation ID
              </label>
              <p className="text-sm font-mono bg-muted px-2 py-1 rounded">
                {details.conversationId}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call Summary */}
      {details.summary && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Call Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-foreground leading-relaxed">
                {details.summary}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Transcript */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Conversation Transcript ({details.transcript.length} messages)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {details.transcript.length > 0 ? (
            <ScrollArea className="h-96 pr-4">
              <div className="space-y-4">
                {details.transcript.map((message, index) => (
                  <div
                    key={message._id || index}
                    className={`flex gap-3 ${
                      message.role === "agent" ? "justify-start" : "justify-end"
                    }`}
                  >
                    <div
                      className={`flex items-start gap-3 max-w-[80%] ${
                        message.role === "user" ? "flex-row-reverse" : ""
                      }`}
                    >
                      <div
                        className={`p-2 rounded-full ${
                          message.role === "agent"
                            ? "bg-primary/10 text-primary"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {message.role === "agent" ? (
                          <Bot className="h-4 w-4" />
                        ) : (
                          <User className="h-4 w-4" />
                        )}
                      </div>
                      <div
                        className={`p-3 rounded-lg ${
                          message.role === "agent"
                            ? "bg-muted text-foreground"
                            : "bg-primary text-primary-foreground"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium opacity-70">
                            {message.role === "agent" ? "AI Agent" : "Customer"}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed">
                          {message.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium text-foreground mb-2">
                No transcript available
              </h3>
              <p className="text-sm text-muted-foreground">
                The conversation transcript is not available for this call.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
