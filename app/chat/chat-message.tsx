import Link from "next/link";
import { ChatIcon } from "./chat-icons";
import { helpSources, type ChatMessage } from "./chat-data";

export function ChatMessageView({ message }: { message: ChatMessage }) {
  if (message.role === "system") {
    return (
      <div className="chat-system" role="status">
        <ChatIcon name="check" size={15} />
        {message.text}
      </div>
    );
  }

  return (
    <article className={"chat-message " + message.role}>
      <span className="chat-avatar">
        {message.role === "assistant" ? (
          <ChatIcon name="spark" size={19} />
        ) : (
          "You"
        )}
      </span>

      <div className="chat-message-content">
        <strong>
          {message.role === "assistant" ? "CreareMind Assistant" : "You"}
        </strong>

        <p>{message.text}</p>

        {!!message.sourceIds?.length && (
          <div className="chat-citations">
            <span>Sources</span>

            {message.sourceIds.map((id) => {
              const source = helpSources.find((item) => item.id === id);

              return source ? (
                <Link
                  href={`/chat/sources/${id}`}
                  key={id}
                  aria-label={`Read source article: ${source.title}`}
                >
                  <ChatIcon name="file" size={15} />
                  {source.title}
                  <span aria-hidden="true">↗</span>
                </Link>
              ) : null;
            })}
          </div>
        )}
      </div>
    </article>
  );
}
