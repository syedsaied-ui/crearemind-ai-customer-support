import Link from "next/link";
import { helpSources } from "../chat-data";
import { ChatIcon } from "../chat-icons";

export default function HelpCenter() {
  return (
    <main className="chat-app chat-source-page">
      <div className="chat-source-container">
        <Link className="chat-back" href="/chat">
          <ChatIcon name="arrow" size={18} />
          Back to support chat
        </Link>

        <div className="chat-source-intro">
          <span className="chat-source-icon">
            <ChatIcon name="book" size={25} />
          </span>

          <span className="chat-eyebrow">CREAREMIND HELP CENTER</span>
          <h1>Support guides</h1>
          <p>Browse the guides used by your support assistant.</p>
        </div>

        <div className="chat-source-grid">
          {helpSources.map((source) => (
            <Link
              className="chat-source-card"
              key={source.id}
              href={`/chat/sources/${source.id}`}
            >
              <span>{source.category}</span>
              <strong>{source.title}</strong>
              <p>{source.summary}</p>
              <small>Read guide ↗</small>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
