import type { FormEvent, KeyboardEvent, RefObject } from "react";
import { ChatIcon } from "./chat-icons";

type ComposerProps = {
  value: string;
  inputRef: RefObject<HTMLTextAreaElement | null>;
  disabled: boolean;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onKeyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
};

export function ChatComposer({
  value,
  inputRef,
  disabled,
  onChange,
  onSubmit,
  onKeyDown,
}: ComposerProps) {
  return (
    <div className="chat-compose-area">
      <form className="chat-compose" onSubmit={onSubmit}>
        <textarea
          ref={inputRef}
          rows={1}
          maxLength={4000}
          required
          disabled={disabled}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Type your message..."
          aria-label="Your message"
          aria-describedby="chat-compose-hint"
        />

        <button
          type="submit"
          disabled={!value.trim() || disabled}
          aria-label="Send message"
        >
          <ChatIcon name="send" size={19} />
        </button>
      </form>

      <p id="chat-compose-hint">
        Press Enter to send · Shift + Enter for a new line · Demo assistant
      </p>
    </div>
  );
}
