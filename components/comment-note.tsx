"use client"

import { useState } from "react";
import { X, Pin, PinOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface CommentNoteProps {
  id: string;
  text: string;
  isPinned?: boolean;
  date?: Date;
  onUpdate?: (id: string, text: string) => void;
  onDelete?: (id: string) => void;
  onPinToggle?: (id: string) => void;
  className?: string;
}

export function CommentNote({
  id,
  text: initialText,
  isPinned = false,
  date,
  onUpdate,
  onDelete,
  onPinToggle,
  className = "",
}: CommentNoteProps) {
  const [text, setText] = useState(initialText);
  const [isEditing, setIsEditing] = useState(!initialText);
  const [isHovered, setIsHovered] = useState(false);

  const handleSave = () => {
    if (text.trim()) {
      onUpdate?.(id, text);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    onDelete?.(id);
  };

  return (
    <div
      className={cn(
        "paper-bg paper-shadow rounded-lg p-3 space-y-2 transition-all relative group",
        isPinned && "ring-2 ring-primary/20",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        {date && (
          <span className="text-xs text-muted-foreground">
            {date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        )}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onPinToggle?.(id)}
            className="p-1 hover:bg-secondary rounded transition-colors"
            title={isPinned ? "Unpin" : "Pin"}
          >
            {isPinned ? (
              <Pin className="w-4 h-4 text-primary" />
            ) : (
              <PinOff className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
          <button
            onClick={handleDelete}
            className="p-1 hover:bg-destructive/10 rounded transition-colors"
            title="Delete"
          >
            <X className="w-4 h-4 text-destructive" />
          </button>
        </div>
      </div>

      {/* Content */}
      {isEditing ? (
        <div className="space-y-2">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment or note..."
            className="min-h-[80px] handwritten text-sm resize-none"
            autoFocus
          />
          <div className="flex gap-2 justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsEditing(false);
                setText(initialText);
              }}
            >
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      ) : (
        <div
          className="text-sm handwritten cursor-text min-h-[60px]"
          onClick={() => setIsEditing(true)}
        >
          {text || (
            <span className="text-muted-foreground italic">
              Click to add a comment...
            </span>
          )}
        </div>
      )}
    </div>
  );
}

