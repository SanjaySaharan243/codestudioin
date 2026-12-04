import { VolumeX, Bot, Camera, CameraOff, Mic, MicOff, Maximize2, Minimize2, PhoneOff, Volume2, Radio, Clock, User, RefreshCw, Send, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { useBrowserInterviewVoice } from "@/hooks/use-browser-interview-voice";
import type { RefObject } from "react";
import type { Caption } from "@/lib/interview-live";
import { captionMessages } from "@/lib/interview-live";
import { MentorAvatar } from "@/components/interview/MentorAvatar";
type Props = {
  voice: ReturnType<typeof useBrowserInterviewVoice>; name: string; role: string; remaining: string;
  captions: Caption[]; cameraOn: boolean; cameraError: string; videoRef: RefObject<HTMLVideoElement | null>;
  toggleCamera: () => void; fullScreen: boolean; toggleFullscreen: () => void;
  finish: () => void; leave: () => void;
};
export function LiveInterviewRoom(p: Props) {
  const connected = p.voice.status === "connected";
  const messages = captionMessages(p.captions);
  const lastAI = messages.filter(m => m.role === "assistant").at(-1)?.content;
  const lastAnswer = messages.filter(m => m.role === "user").at(-1)?.content;
  const status = p.voice.error ? "Question unavailable" : p.voice.status === "connecting" ? "Preparing interview…" : connected ? p.voice.phase === "thinking" ? "Preparing next question…" : p.voice.phase === "speaking" ? "Interviewer speaking" : p.voice.muted ? "Microphone muted" : p.voice.recognitionAvailable ? "Listening…" : "Ready for your answer" : "Call ended";
  return <section aria-label="Interview room" className="live-interview-room">
    <header className="live-interview-header">
      <div className="flex min-w-0 items-center gap-3"><div className="live-brand-icon"><Bot size={22} /></div><div className="min-w-0"><p className="font-display font-bold">CodeStudio Interview</p><p className="truncate text-sm text-muted-foreground">{p.role} · Full Interview</p></div></div>
      <div className="flex items-center gap-3"><span className="live-timer"><Clock size={15} />{p.remaining}</span><Button size="icon" variant="outline" title={p.fullScreen ? "Exit full screen" : "Full screen"} aria-label={p.fullScreen ? "Exit full screen" : "Full screen"} onClick={p.toggleFullscreen}>{p.fullScreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}</Button></div>
    </header>
    <div className="live-interview-split">
      <section className="live-assistant-panel" aria-label="AI interviewer">
        <div className="live-panel-heading"><span className="flex items-center gap-2"><Radio size={16} /> AI INTERVIEWER</span><span role="status" className={connected ? "text-accent-green" : "text-muted-foreground"}>{status}</span></div>
        <div className="live-assistant-stage"><MentorAvatar state={p.voice.phase === "thinking" || p.voice.status === "connecting" ? (p.voice.status === "connecting" ? "idle" : "thinking") : (p.voice.phase === "speaking" || p.voice.interviewerSpeaking) ? "speaking" : connected && p.voice.phase === "listening" ? "listening" : "idle"} /></div>
        <div className="live-spoken-question"><span className="text-xs font-semibold text-primary">INTERVIEWER</span><p>{lastAI || (p.voice.status === "connecting" ? "Preparing your interview…" : "Ready when you are.")}</p></div>
        <details className="live-transcript"><summary>Conversation transcript <span>{messages.length} turns</span></summary><div role="log" aria-label="Interview transcript">{messages.map((m, i) => <div key={i}><span className={m.role === "assistant" ? "text-primary" : "text-accent-green"}>{m.role === "assistant" ? "Interviewer" : p.name}</span><p>{m.content}</p></div>)}</div></details>
      </section>
      <section className="live-candidate-panel" aria-label="Candidate camera">
        <div className="live-panel-heading"><span className="flex items-center gap-2"><User size={16} /> {p.name}</span><span className="text-muted-foreground">{p.cameraOn ? "Camera on" : "Camera off"}</span></div>
        <div className="live-camera-stage"><video ref={p.videoRef} autoPlay muted playsInline className={p.cameraOn ? "" : "invisible"} />{!p.cameraOn && <div className="live-camera-placeholder"><User size={64} strokeWidth={1} /><span>{p.name}</span></div>}<div className="live-camera-controls"><Button variant={p.cameraOn ? "secondary" : "outline"} size="icon" aria-label={p.cameraOn ? "Turn camera off" : "Turn camera on"} title={p.cameraOn ? "Turn camera off" : "Turn camera on"} onClick={p.toggleCamera}>{p.cameraOn ? <Camera size={20} /> : <CameraOff size={20} />}</Button><Button disabled={!connected || !p.voice.recognitionAvailable} variant={p.voice.muted ? "destructive" : "secondary"} size="icon" aria-label={p.voice.muted ? "Unmute microphone" : "Mute microphone"} title={p.voice.muted ? "Unmute microphone" : "Mute microphone"} onClick={() => p.voice.setMuted(!p.voice.muted)}>{p.voice.muted ? <MicOff size={20} /> : <Mic size={20} />}</Button></div></div>
        {p.cameraError && <p role="alert" className="text-sm text-destructive">{p.cameraError}</p>}
        <div className="live-answer-caption"><span className="flex items-center gap-2 text-xs font-semibold text-accent-green"><Mic size={14} /> YOUR ANSWER</span><p>{p.voice.draft || lastAnswer || (connected ? "Ready for your answer" : "Waiting for the first question")}</p></div>
        <div className="space-y-2">
          <label htmlFor="interview-answer" className="text-xs font-semibold text-muted-foreground">Answer / correction</label>
          <Textarea id="interview-answer" value={p.voice.draft} onChange={event => p.voice.setDraft(event.target.value)} disabled={!connected || p.voice.phase !== "listening" || Boolean(p.voice.error)} placeholder="Your spoken answer appears here, or type your answer…" className="min-h-20 max-h-36 resize-y" />
          <Button size="sm" variant="outline" onClick={p.voice.submit} disabled={!connected || p.voice.phase !== "listening" || !p.voice.draft.trim() || Boolean(p.voice.error)}><Send size={15} /> Send answer</Button>
        </div>
      </section>
    </div>
    {p.voice.error && <div role="alert" className="live-call-error">{p.voice.error}</div>}
    {p.voice.speechError && <div role="alert" className="live-call-error">{p.voice.speechError}</div>}
    {connected && !p.voice.recognitionAvailable && !p.voice.speechError && <p className="px-6 text-sm text-muted-foreground">Speech recognition is unavailable in this browser. You can type your answers.</p>}
    {connected && !p.voice.synthesisAvailable && <p className="px-6 text-sm text-muted-foreground">Audio playback is unavailable in this browser. Your questions appear above.</p>}
    <footer className="live-interview-footer"><div className="text-xs text-muted-foreground">Browser speech · Camera stays on your device</div><div className="flex flex-wrap items-center gap-2">{p.voice.synthesisAvailable && <Button variant="outline" aria-pressed={p.voice.interviewerMuted} onClick={() => p.voice.setInterviewerMuted(!p.voice.interviewerMuted)}>{p.voice.interviewerMuted ? <VolumeX size={16} /> : <Volume2 size={16} />} {p.voice.interviewerMuted ? "Unmute interviewer" : "Mute interviewer"}</Button>}{(p.voice.phase === "speaking" || p.voice.interviewerSpeaking) ? <Button variant="outline" onClick={p.voice.interrupt}><Square size={16} /> Interrupt / Start answering</Button> : connected && p.voice.synthesisAvailable && <Button variant="outline" disabled={p.voice.phase === "thinking" || Boolean(p.voice.error) || p.voice.interviewerMuted} onClick={p.voice.replay}><Volume2 size={16} /> Replay question</Button>}{p.voice.error && <Button variant="outline" onClick={p.voice.retry}><RefreshCw size={16} /> Retry question</Button>}<Button variant="outline" onClick={p.leave}>Leave interview</Button><Button variant="destructive" disabled={!connected || (!lastAnswer && !p.voice.draft.trim())} onClick={p.finish}><PhoneOff size={16} /> Finish & get feedback</Button></div></footer>
  </section>;
}