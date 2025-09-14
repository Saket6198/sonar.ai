"use client";

import { useState, useEffect } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, X, Phone } from "lucide-react";
import { toast } from "sonner";

interface CallGroup {
  id: string;
  name: string;
  description: string;
  phoneNumbers: { number: string; label: string }[];
  createdAt: string;
}

interface EditGroupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  group: CallGroup | null;
  onGroupUpdated: () => void;
}

export function EditGroupDialog({
  open,
  onOpenChange,
  group,
  onGroupUpdated,
}: EditGroupDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [phoneNumbers, setPhoneNumbers] = useState<
    { number: string; label: string }[]
  >([]);
  const [currentNumber, setCurrentNumber] = useState("");
  const [currentLabel, setCurrentLabel] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (group && open) {
      setName(group.name);
      setDescription(group.description);
      setPhoneNumbers([...group.phoneNumbers]);
    }
  }, [group, open]);

  const handleAddNumber = () => {
    if (!currentNumber.trim()) {
      toast.error("Phone number is required");
      return;
    }

    // Basic phone number validation
    const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(currentNumber.trim())) {
      toast.error("Please enter a valid phone number");
      return;
    }

    // Check for duplicates
    if (phoneNumbers.some((p) => p.number === currentNumber.trim())) {
      toast.error("Phone number already added");
      return;
    }

    setPhoneNumbers((prev) => [
      ...prev,
      {
        number: currentNumber.trim(),
        label: currentLabel.trim(),
      },
    ]);
    setCurrentNumber("");
    setCurrentLabel("");
  };

  const handleRemoveNumber = (index: number) => {
    setPhoneNumbers((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!group) return;

    if (!name.trim()) {
      toast.error("Group name is required");
      return;
    }

    if (phoneNumbers.length === 0) {
      toast.error("At least one phone number is required");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/batch-calls/groups/${group.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          phoneNumbers,
        }),
      });

      if (response.ok) {
        onGroupUpdated();
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to update group");
      }
    } catch (error) {
      console.error("Error updating group:", error);
      toast.error("Error updating group");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setDescription("");
    setPhoneNumbers([]);
    setCurrentNumber("");
    setCurrentLabel("");
  };

  const handleClose = () => {
    if (!isSubmitting) {
      handleReset();
      onOpenChange(false);
    }
  };

  if (!group) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Call Group</DialogTitle>
          <DialogDescription>
            Update group details and manage phone numbers
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Group Details */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Group Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter group name"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter group description"
                disabled={isSubmitting}
              />
            </div>
          </div>

          {/* Phone Numbers */}
          <div className="space-y-4">
            <Label>Phone Numbers</Label>

            {/* Add Number Form */}
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  value={currentNumber}
                  onChange={(e) => setCurrentNumber(e.target.value)}
                  placeholder="Phone number (e.g., +1234567890)"
                  disabled={isSubmitting}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddNumber();
                    }
                  }}
                />
              </div>
              <div className="flex-1">
                <Input
                  value={currentLabel}
                  onChange={(e) => setCurrentLabel(e.target.value)}
                  placeholder="Label (optional)"
                  disabled={isSubmitting}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddNumber();
                    }
                  }}
                />
              </div>
              <Button
                type="button"
                onClick={handleAddNumber}
                disabled={isSubmitting}
                size="icon"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* Added Numbers List */}
            {phoneNumbers.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Phone Numbers ({phoneNumbers.length})
                </p>
                <div className="max-h-32 overflow-y-auto space-y-2 border rounded-md p-3">
                  {phoneNumbers.map((phone, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-muted p-2 rounded"
                    >
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="font-mono">{phone.number}</span>
                        {phone.label && (
                          <Badge variant="secondary" className="text-xs">
                            {phone.label}
                          </Badge>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveNumber(index)}
                        disabled={isSubmitting}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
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
              {isSubmitting ? "Updating..." : "Update Group"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
