"use client";

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { PhoneForwarded, Users, Phone, Plus, Play } from "lucide-react";
import { BatchGroupManager } from "@/components/dashboard/batch-group-manager";
import { BatchJobsList } from "@/components/dashboard/batch-jobs-list";
import { CreateGroupDialog } from "@/components/dashboard/create-group-dialog";
import { StartJobDialog } from "@/components/dashboard/start-job-dialog";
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

export default function BatchCallsPage() {
  const [groups, setGroups] = useState<CallGroup[]>([]);
  const [jobs, setJobs] = useState<BatchJob[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<CallGroup | null>(null);
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [isStartJobOpen, setIsStartJobOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("groups");

  const fetchGroups = async () => {
    try {
      const response = await fetch("/api/batch-calls/groups");
      if (response.ok) {
        const data = await response.json();
        setGroups(data);
      } else {
        console.error("Failed to fetch groups");
      }
    } catch (error) {
      console.error("Error fetching groups:", error);
    }
  };

  const fetchJobs = async () => {
    try {
      const response = await fetch("/api/batch-calls/jobs");
      if (response.ok) {
        const data = await response.json();
        setJobs(data);
      } else {
        console.error("Failed to fetch jobs");
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchGroups(), fetchJobs()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleGroupCreated = async (newGroup: CallGroup) => {
    setGroups((prev) => [newGroup, ...prev]);
    setIsCreateGroupOpen(false);
    toast.success("Group created successfully!");
  };

  const handleJobStarted = async (newJob: BatchJob) => {
    setJobs((prev) => [newJob, ...prev]);
    setIsStartJobOpen(false);
    setSelectedGroup(null);
    toast.success("Batch calling job started successfully!");
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <PhoneForwarded className="h-8 w-8" />
              Batch Calling
            </h1>
            <p className="text-muted-foreground">
              Create groups and manage bulk calling campaigns
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Groups
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{groups.length}</div>
              <p className="text-xs text-muted-foreground">
                Active call groups
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Numbers
              </CardTitle>
              <Phone className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {groups.reduce(
                  (total, group) => total + group.phoneNumbers.length,
                  0
                )}
              </div>
              <p className="text-xs text-muted-foreground">Across all groups</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <Play className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {
                  jobs.filter(
                    (job) =>
                      job.status === "pending" || job.status === "in_progress"
                  ).length
                }
              </div>
              <p className="text-xs text-muted-foreground">Currently running</p>
            </CardContent>
          </Card>
        </div>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-4"
        >
          <TabsList>
            <TabsTrigger value="groups">Call Groups</TabsTrigger>
            <TabsTrigger value="jobs">Batch Jobs</TabsTrigger>
          </TabsList>

          <TabsContent value="groups" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Manage Call Groups</h2>
              <Button onClick={() => setIsCreateGroupOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Create Group
              </Button>
            </div>

            <BatchGroupManager
              groups={groups}
              onGroupSelect={setSelectedGroup}
              onGroupUpdate={fetchGroups}
              selectedGroup={selectedGroup}
            />

            {selectedGroup && (
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Selected Group: {selectedGroup.name}</span>
                    <Button onClick={() => setIsStartJobOpen(true)}>
                      <Play className="mr-2 h-4 w-4" />
                      Start Job
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    {selectedGroup.phoneNumbers.length} phone numbers ready for
                    batch calling
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {selectedGroup.phoneNumbers
                      .slice(0, 5)
                      .map((phone, index) => (
                        <Badge key={index} variant="secondary">
                          {phone.number}
                        </Badge>
                      ))}
                    {selectedGroup.phoneNumbers.length > 5 && (
                      <Badge variant="outline">
                        +{selectedGroup.phoneNumbers.length - 5} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="jobs" className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold">Batch Call Jobs</h2>
              <p className="text-muted-foreground">
                Track your calling campaigns
              </p>
            </div>

            {jobs.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-10">
                  <PhoneForwarded className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold">No batch jobs yet</h3>
                  <p className="text-muted-foreground text-center mb-4">
                    Create a group and start your first batch calling campaign
                  </p>
                  <Button onClick={() => setActiveTab("groups")}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Group
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <BatchJobsList jobs={jobs} />
            )}
          </TabsContent>
        </Tabs>

        <CreateGroupDialog
          open={isCreateGroupOpen}
          onOpenChange={setIsCreateGroupOpen}
          onGroupCreated={handleGroupCreated}
        />

        <StartJobDialog
          open={isStartJobOpen}
          onOpenChange={setIsStartJobOpen}
          group={selectedGroup}
          onJobStarted={handleJobStarted}
        />
      </div>
    </DashboardLayout>
  );
}
