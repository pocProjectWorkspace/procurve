import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { CalendarIcon, Check, ArrowRight, ArrowLeft, Video, Users, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { RecruiterCandidate } from "@/data/recruiterMockData";
import { motion, AnimatePresence } from "framer-motion";

interface ScheduleInterviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidate: RecruiterCandidate | null;
  onScheduled?: (data: ScheduleData) => void;
}

interface ScheduleData {
  candidateId: string;
  round: string;
  date: Date;
  time: string;
  duration: string;
  mode: string;
  meetingLink: string;
  panelMembers: string[];
  sendInvite: boolean;
}

const panelOptions = [
  "Sarah Kim", "John Park", "Michael Torres", "Priya Sharma",
  "David Brown", "Omar Hassan", "Anna Kowalski", "Nina Costa", "Nasreen FS",
];

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00",
];

export default function ScheduleInterviewModal({ open, onOpenChange, candidate, onScheduled }: ScheduleInterviewModalProps) {
  const [step, setStep] = useState(1);
  const [round, setRound] = useState("1");
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("45");
  const [mode, setMode] = useState("google_meet");
  const [meetingLink, setMeetingLink] = useState("");
  const [selectedPanel, setSelectedPanel] = useState<string[]>([]);
  const [sendInvite, setSendInvite] = useState(true);

  const reset = () => {
    setStep(1);
    setRound("1");
    setDate(undefined);
    setTime("");
    setDuration("45");
    setMode("google_meet");
    setMeetingLink("");
    setSelectedPanel([]);
    setSendInvite(true);
  };

  const handleClose = (v: boolean) => {
    if (!v) reset();
    onOpenChange(v);
  };

  const togglePanel = (name: string) => {
    setSelectedPanel((prev) =>
      prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]
    );
  };

  const canProceedStep1 = date && time && selectedPanel.length > 0;

  const handleConfirm = () => {
    if (!candidate || !date) return;
    onScheduled?.({
      candidateId: candidate.id,
      round,
      date,
      time,
      duration,
      mode,
      meetingLink: meetingLink || `https://meet.google.com/abc-defg-hij`,
      panelMembers: selectedPanel,
      sendInvite,
    });
    setStep(3);
  };

  if (!candidate) return null;

  const modeLabel = mode === "google_meet" ? "Google Meet" : mode === "zoom" ? "Zoom" : mode === "teams" ? "MS Teams" : "Internal VC";

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-foreground flex items-center gap-2">
            <Video className="h-4 w-4 text-accent" />
            Schedule Interview — {candidate.name}
          </DialogTitle>
        </DialogHeader>

        {/* Step indicators */}
        <div className="flex items-center gap-2 mb-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-1">
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold",
                step >= s ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
              )}>
                {step > s ? <Check className="h-3.5 w-3.5" /> : s}
              </div>
              {s < 3 && <div className={cn("w-8 h-0.5", step > s ? "bg-accent" : "bg-muted")} />}
            </div>
          ))}
          <span className="text-xs text-muted-foreground ml-2">
            {step === 1 ? "Details" : step === 2 ? "Confirm" : "Done"}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              {/* Round */}
              <div>
                <label className="text-xs font-medium text-foreground">Round</label>
                <Select value={round} onValueChange={setRound}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Round 1 — Technical</SelectItem>
                    <SelectItem value="2">Round 2 — System Design</SelectItem>
                    <SelectItem value="3">Round 3 — Cultural Fit</SelectItem>
                    <SelectItem value="hr">HR Round</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-foreground">Date</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={cn("w-full mt-1 justify-start text-left font-normal", !date && "text-muted-foreground")}>
                        <CalendarIcon className="mr-2 h-3.5 w-3.5" />
                        {date ? format(date, "PPP") : "Pick date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(d) => d < new Date()}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <label className="text-xs font-medium text-foreground">Time</label>
                  <Select value={time} onValueChange={setTime}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select time" /></SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Duration & Mode */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-foreground">Duration</label>
                  <Select value={duration} onValueChange={setDuration}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="45">45 minutes</SelectItem>
                      <SelectItem value="60">60 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-medium text-foreground">Mode</label>
                  <Select value={mode} onValueChange={setMode}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="google_meet">Google Meet</SelectItem>
                      <SelectItem value="zoom">Zoom</SelectItem>
                      <SelectItem value="teams">MS Teams</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Meeting Link */}
              <div>
                <label className="text-xs font-medium text-foreground">Meeting Link (optional — auto-generated if blank)</label>
                <Input className="mt-1" placeholder="https://meet.google.com/..." value={meetingLink} onChange={(e) => setMeetingLink(e.target.value)} />
              </div>

              {/* Panel Members */}
              <div>
                <label className="text-xs font-medium text-foreground">Panel Members</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {panelOptions.map((name) => (
                    <Badge
                      key={name}
                      variant={selectedPanel.includes(name) ? "default" : "outline"}
                      className={cn(
                        "cursor-pointer text-xs",
                        selectedPanel.includes(name) && "bg-accent text-accent-foreground"
                      )}
                      onClick={() => togglePanel(name)}
                    >
                      {name}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button onClick={() => setStep(2)} disabled={!canProceedStep1} className="w-full bg-accent text-accent-foreground hover:brightness-110">
                Continue <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Candidate</span>
                  <span className="font-medium text-foreground">{candidate.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Role</span>
                  <span className="font-medium text-foreground">{candidate.role}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Round</span>
                  <span className="font-medium text-foreground">{round === "hr" ? "HR Round" : `Round ${round}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date & Time</span>
                  <span className="font-medium text-foreground">{date ? format(date, "PPP") : ""} at {time}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium text-foreground">{duration} min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Mode</span>
                  <span className="font-medium text-foreground">{modeLabel}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Meeting Link</span>
                  <span className="font-medium text-accent text-xs truncate max-w-[200px]">{meetingLink || "Auto-generated"}</span>
                </div>
                <div className="flex justify-between text-sm items-start">
                  <span className="text-muted-foreground">Panel</span>
                  <div className="flex flex-wrap gap-1 justify-end max-w-[200px]">
                    {selectedPanel.map((p) => (
                      <Badge key={p} variant="outline" className="text-[10px]">{p}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox id="send-invite" checked={sendInvite} onCheckedChange={(v) => setSendInvite(!!v)} />
                <label htmlFor="send-invite" className="text-sm text-foreground cursor-pointer">Send calendar invite to candidate & panel</label>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back
                </Button>
                <Button onClick={handleConfirm} className="flex-1 bg-accent text-accent-foreground hover:brightness-110">
                  Confirm & Schedule
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6 space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <Check className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Interview Scheduled!</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {candidate.name} — {round === "hr" ? "HR Round" : `Round ${round}`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {date ? format(date, "PPP") : ""} at {time} · {duration} min
                </p>
              </div>
              {sendInvite && (
                <Badge className="bg-accent/10 text-accent border-accent/20">
                  ✉ Invite sent to candidate & panel
                </Badge>
              )}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" onClick={() => handleClose(false)} className="flex-1">Close</Button>
                <Button onClick={() => { reset(); setStep(1); }} className="flex-1 bg-accent text-accent-foreground hover:brightness-110">Schedule Another</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
