import { useEffect, useRef } from "react";
import { voiceNote } from "./voice-note.js";
import "./voice-note.css";

/** `sound` is the file to play. `peaks` is how loud each bar is, as a list of numbers, and `words` is what is said. */
export function VoiceNote({ name, photo, when, sound, seconds, peaks, words }) {
  const root = useRef(null);
  useEffect(() => voiceNote(root.current), [sound, words]);
  return (
    <div ref={root} key={words} className="dh-voice" data-seconds={seconds} data-sound={sound}>
      <header>
        <img src={photo} alt="" />
        <p><strong>{name}</strong><span>{when}</span></p>
        <button type="button" className="dh-voice-pace" aria-label="Speed">1×</button>
      </header>
      <div className="dh-voice-play">
        <button type="button" aria-label="Play">
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path className="dh-voice-go" d="M7 4.9c0-.8.9-1.3 1.6-.9l7.7 4.9c.6.4.6 1.3 0 1.7l-7.7 4.9c-.7.4-1.6 0-1.6-.9z" />
            <path className="dh-voice-stop" d="M6.5 4h1.6c.5 0 .9.4.9.9v10.2c0 .5-.4.9-.9.9H6.5c-.5 0-.9-.4-.9-.9V4.900c0-.5.4-.9.9-.9m5.400 0h1.6c.5 0 .9.4.9.9v10.2c0 .5-.4.9-.9.9h-1.600c-.5 0-.9-.4-.9-.9V4.9c0-.5.4-.9.9-.9" />
          </svg>
        </button>
        <div className="dh-voice-wave" role="slider" tabIndex={0} aria-label="Place in the note" aria-valuemin={0} aria-valuemax={seconds} data-peaks={peaks.join(" ")} />
        <time />
      </div>
      <p className="dh-voice-words">{words}</p>
    </div>
  );
}
