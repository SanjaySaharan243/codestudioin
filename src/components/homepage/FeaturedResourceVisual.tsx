import { Code2, Github, Check, Mic, Sparkles, Braces, Terminal } from "lucide-react";

/** Decorative, browser-local previews; never open paid sessions or request media. */
export function FeaturedResourceVisual({ kind }: { kind: "projects" | "interview" }) {
  if (kind === "projects") return (
    <div className="featured-resource-visual project-editor-scene" aria-hidden="true">
      <div className="project-editor-window">
        <div className="preview-window-bar"><span className="preview-dots"><i /><i /><i /></span><Code2 /><span>app.tsx</span><Github /></div>
        <div className="project-editor-code">
          <p><small>01</small><span>import</span> {'{'} build {'}'} from <b>"your-ideas"</b>;</p>
          <p><small>02</small></p>
          <p><small>03</small><span>export default function</span> Project() {'{'}</p>
          <p><small>04</small>  <span>const</span> skills = [<b>"React"</b>, <b>"API"</b>];</p>
          <p><small>05</small>  <span>return</span> (</p>
          <p><small>06</small>    &lt;<b>YourNextBigIdea</b> /&gt;</p>
          <p><small>07</small>  );</p>
          <p><small>08</small>{'}'}<i className="editor-caret" /></p>
        </div>
        <div className="project-editor-footer"><Terminal /> build complete <Check /></div>
      </div>
      <div className="project-build-badge"><Github /> From idea to repository <Check /></div>
    </div>
  );
  return (
    <div className="featured-resource-visual interview-orbit-scene" aria-hidden="true">
      <div className="interview-radar"><i /><i /><i /><i /><div className="radar-sweep" /><span className="radar-core"><Sparkles /></span><span className="radar-node radar-node-code"><Braces /></span><span className="radar-node radar-node-mic"><Mic /></span></div>
      <div className="interview-preview-message interviewer-message"><Sparkles /><span>What trade-offs did you make<br />in your project?</span></div>
      <div className="interview-preview-message candidate-message"><Mic /><span>I chose this approach because…</span><span className="preview-speaking-bars"><i /><i /><i /><i /></span></div>
    </div>
  );
}