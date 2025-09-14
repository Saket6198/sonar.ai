"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Phone,
  Calendar,
  MoreHorizontal,
  Edit,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EditGroupDialog } from "./edit-group-dialog";
import { toast } from "sonner";

interface CallGroup {
  id: string;
  name: string;
  description: string;
  phoneNumbers: { number: string; label: string }[];
  createdAt: string;
}

interface BatchGroupManagerProps {
  groups: CallGroup[];
  onGroupSelect: (group: CallGroup | null) => void;
  onGroupUpdate: () => void;
  selectedGroup: CallGroup | null;
}

export function BatchGroupManager({
  groups,
  onGroupSelect,
  onGroupUpdate,
  selectedGroup,
}: BatchGroupManagerProps) {
  const [editingGroup, setEditingGroup] = useState<CallGroup | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleEdit = (group: CallGroup) => {
    setEditingGroup(group);
    setIsEditDialogOpen(true);
  };

  const handleDelete = async (group: CallGroup) => {
    if (
      !confirm(`Are you sure you want to delete the group "${group.name}"?`)
    ) {
      return;
    }

    try {
      const response = await fetch(`/api/batch-calls/groups/${group.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Group deleted successfully!");
        onGroupUpdate();
        if (selectedGroup?.id === group.id) {
          onGroupSelect(null);
        }
      } else {
        toast.error("Failed to delete group");
      }
    } catch (error) {
      console.error("Error deleting group:", error);
      toast.error("Error deleting group");
    }
  };

  const handleGroupUpdated = () => {
    setIsEditDialogOpen(false);
    setEditingGroup(null);
    onGroupUpdate();
    toast.success("Group updated successfully!");
  };

  if (groups.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-10">
          <Users className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">No groups created yet</h3>
          <p className="text-muted-foreground text-center mb-4">
            Create your first call group to start batch calling campaigns
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <Card
            key={group.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedGroup?.id === group.id ? "ring-2 ring-primary" : ""
            }`}
            onClick={() =>
              onGroupSelect(selectedGroup?.id === group.id ? null : group)
            }
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{group.name}</CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    asChild
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(group);
                      }}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(group);
                      }}
                      className="text-red-600"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              {group.description && (
                <CardDescription>{group.description}</CardDescription>
              )}
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    {group.phoneNumbers.length} phone numbers
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Created {new Date(group.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {group.phoneNumbers.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">
                      Phone numbers:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {group.phoneNumbers.slice(0, 3).map((phone, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-xs"
                        >
                          {phone.number}
                        </Badge>
                      ))}
                      {group.phoneNumbers.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{group.phoneNumbers.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <EditGroupDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        group={editingGroup}
        onGroupUpdated={handleGroupUpdated}
      />
    </>
  );
}
