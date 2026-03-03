import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, Send, StopCircle, Loader2, X } from "lucide-react";
import { localStorageHelper } from "@/lib/localstorage-helper";
import { toast } from "sonner";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

interface GroupAlertModalProps {
  groupId: string;
  groupName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GroupAlertModal({
  groupId,
  groupName,
  open,
  onOpenChange,
}: GroupAlertModalProps) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeAlert, setActiveAlert] = useState<any>(null);

  const fetchActiveAlert = async () => {
    try {
      const response = await fetch(
        `${SERVER_BASE_URL}/api/alert/active?group_id=${groupId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorageHelper.get("token")}`,
          },
        },
      );
      if (response.ok) {
        const data = await response.json();
        setActiveAlert(data);
      }
    } catch (error) {
      console.error("Failed to fetch active alert", error);
    }
  };

  useEffect(() => {
    if (open) {
      fetchActiveAlert();
    }
  }, [open, groupId]);

  const handleStartAlert = async () => {
    if (!message.trim()) {
      toast.error("Please enter an alert message");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${SERVER_BASE_URL}/api/alert`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorageHelper.get("token")}`,
        },
        body: JSON.stringify({
          message,
          group_id: groupId,
          type: "emergency",
        }),
      });

      if (!response.ok) throw new Error("Failed to start alert");

      const data = await response.json();
      setActiveAlert(data);
      toast.success(`Emergency alert sent to "${groupName}"!`);
      setMessage("");
    } catch (error) {
      toast.error("Failed to send alert");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStopAlert = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch(`${SERVER_BASE_URL}/api/alert`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorageHelper.get("token")}`,
        },
        body: JSON.stringify({ group_id: groupId }),
      });

      if (!response.ok) throw new Error("Failed to stop alert");

      setActiveAlert(null);
      toast.success("Emergency alert cleared");
    } catch (error) {
      toast.error("Failed to stop alert");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div
        className={`relative w-full max-w-md mx-4 rounded-2xl shadow-2xl border-2 bg-white transition-all ${
          activeAlert ? "border-red-400" : "border-gray-100"
        }`}
      >
        {/* Close */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div
          className={`p-6 rounded-t-2xl ${activeAlert ? "bg-red-50" : "bg-slate-50"}`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-xl ${activeAlert ? "bg-red-100" : "bg-slate-100"}`}
            >
              <AlertCircle
                className={`h-6 w-6 ${activeAlert ? "text-red-600 animate-pulse" : "text-slate-600"}`}
              />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Emergency Alert
              </h2>
              <p className="text-sm text-muted-foreground">
                Target:{" "}
                <span className="font-semibold text-gray-700">{groupName}</span>
              </p>
            </div>
            {activeAlert && (
              <div className="ml-auto bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full animate-pulse uppercase tracking-wider">
                Live
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {activeAlert ? (
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-1">
                  Active Message
                </p>
                <p className="text-red-800 font-medium">
                  {activeAlert.message}
                </p>
              </div>
              <Button
                variant="destructive"
                className="w-full h-11 text-base"
                onClick={handleStopAlert}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <StopCircle className="h-4 w-4 mr-2" />
                )}
                Stop & Clear Alert
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                  Alert Message
                </label>
                <Textarea
                  placeholder={`Enter emergency message for "${groupName}"...`}
                  className="min-h-[120px] resize-none bg-slate-50 focus:bg-white transition-colors"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => onOpenChange(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 h-10 bg-red-600 hover:bg-red-700 text-white"
                  onClick={handleStartAlert}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Send className="h-4 w-4 mr-2" />
                  )}
                  Broadcast Now
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
