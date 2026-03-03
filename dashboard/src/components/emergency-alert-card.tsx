import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, Send, StopCircle, Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { localStorageHelper } from "@/lib/localstorage-helper";
import { toast } from "sonner";
import { useFetch } from "@/hooks/use-fetch";
import type { DeviceGroup } from "@/types/group";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

export function EmergencyAlertCard() {
  const [message, setMessage] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState<string>("all");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeAlert, setActiveAlert] = useState<any>(null);

  const { data: groups } = useFetch<DeviceGroup[]>(
    `${SERVER_BASE_URL}/api/device-group`,
    { isProtected: true },
  );

  const fetchActiveAlert = async () => {
    try {
      const response = await fetch(`${SERVER_BASE_URL}/api/alert/active`, {
        headers: {
          Authorization: `Bearer ${localStorageHelper.get("token")}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setActiveAlert(data);
      }
    } catch (error) {
      console.error("Failed to fetch active alert", error);
    }
  };

  useEffect(() => {
    fetchActiveAlert();
  }, []);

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
          group_id: selectedGroupId === "all" ? null : selectedGroupId,
          type: "emergency",
        }),
      });

      if (!response.ok) throw new Error("Failed to start alert");

      const data = await response.json();
      setActiveAlert(data);
      toast.success("Emergency alert broadcasted!");
      setMessage("");
    } catch (error) {
      toast.error("Failed to start alert");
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
        body: JSON.stringify({
          group_id: activeAlert?.group_id || null,
        }),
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

  return (
    <Card
      className={`border-2 transition-all ${activeAlert ? "border-red-500 bg-red-50/30" : "border-gray-100"}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle
                className={`h-5 w-5 ${activeAlert ? "text-red-600 animate-pulse" : "text-slate-600"}`}
              />
              Emergency Broadcast
            </CardTitle>
            <CardDescription>
              Broadcast urgent messages to all screens or specific groups.
            </CardDescription>
          </div>
          {activeAlert && (
            <div className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded animate-pulse uppercase tracking-wider">
              Live Alert
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeAlert ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
            <div className="p-4 bg-white border border-red-200 rounded-lg shadow-sm">
              <p className="text-sm font-semibold text-red-900 mb-1">
                Active Message:
              </p>
              <p className="text-red-700">{activeAlert.message}</p>
              <div className="mt-2 text-[10px] text-red-400 font-medium">
                Target:{" "}
                {activeAlert.group_id ? "Specific Group" : "Global Broadcast"}
              </div>
            </div>
            <Button
              variant="destructive"
              className="w-full flex items-center gap-2 h-11"
              onClick={handleStopAlert}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <StopCircle className="h-4 w-4" />
              )}
              Stop Broadcast & Clear Screens
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Broadcast Message
              </label>
              <Textarea
                placeholder="Enter emergency message here..."
                className="min-h-[100px] bg-slate-50 border-slate-200 focus:bg-white transition-colors"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Broadcast Area
                </label>
                <Select
                  value={selectedGroupId}
                  onValueChange={setSelectedGroupId}
                >
                  <SelectTrigger className="bg-slate-50 border-slate-200">
                    <SelectValue placeholder="Select target" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Devices (Global)</SelectItem>
                    {groups?.map((group) => (
                      <SelectItem key={group.id} value={group.id}>
                        {group.name} Only
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button
                  className="w-full h-10 bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-200"
                  onClick={handleStartAlert}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4 mr-2" />
                  )}
                  Broadcast Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
