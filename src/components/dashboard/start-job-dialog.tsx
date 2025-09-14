"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Phone, Play } from "lucide-react";
import { toast } from "sonner";

interface CallGroup {
  id: string;
  name: string;
  description: string;
  phoneNumbers: { number: string; label: string }[];
  createdAt: string;
}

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

interface StartJobDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  group: CallGroup | null;
  onJobStarted: (job: BatchJob) => void;
}

export function StartJobDialog({
  open,
  onOpenChange,
  group,
  onJobStarted,
}: StartJobDialogProps) {
  const [callName, setCallName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!group) return;

    if (!callName.trim()) {
      toast.error("Call name is required");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/batch-calls/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          groupId: group.id,
          callName: callName.trim(),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const newJob: BatchJob = {
          id: data.id,
          jobId: data.jobId,
          name: callName.trim(),
          groupId: group.id,
          status: data.status,
          totalCallsScheduled: data.totalCallsScheduled,
          totalCallsDispatched: 0,
          createdAt: new Date().toISOString(),
        };
        onJobStarted(newJob);
        handleReset();
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to start batch job");
      }
    } catch (error) {
      console.error("Error starting batch job:", error);
      toast.error("Error starting batch job");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setCallName("");
  };

  const handleClose = () => {
    if (!isSubmitting) {
      handleReset();
      onOpenChange(false);
    }
  };

  const generateCallName = () => {
    if (group) {
      const timestamp = new Date().toLocaleString().replace(/[\/,:]/g, "-");
      setCallName(`${group.name} Batch Call ${timestamp}`);
    }
  };

  if (!group) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Play className="h-5 w-5" />
            Start Batch Calling Job
          </DialogTitle>
          <DialogDescription>
            Configure and start a batch calling campaign for "{group.name}"
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Group Info */}
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium">{group.name}</h4>
              <Badge variant="secondary">
                {group.phoneNumbers.length} numbers
              </Badge>
            </div>
            {group.description && (
              <p className="text-sm text-muted-foreground mb-3">
                {group.description}
              </p>
            )}
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                Ready to call {group.phoneNumbers.length} phone numbers
              </span>
            </div>
          </div>

          {/* Job Configuration */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="callName">Call Campaign Name</Label>
              <div className="flex gap-2">
                <Input
                  id="callName"
                  value={callName}
                  onChange={(e) => setCallName(e.target.value)}
                  placeholder="Enter campaign name"
                  disabled={isSubmitting}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={generateCallName}
                  disabled={isSubmitting}
                >
                  Auto
                </Button>
              </div>
            </div>

            {/* Scheduling Options */}
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                The batch calling job will start immediately when you click
                "Start Job".
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? "Starting..." : "Start Job"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
