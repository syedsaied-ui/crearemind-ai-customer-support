import Link from "next/link";
import { notFound } from "next/navigation";
import { helpSources } from "../../chat-data";
import { ChatIcon } from "../../chat-icons";

export function generateStaticParams() {
  return helpSources.map((source) => ({ id: source.id }));
}

export default async function SourcePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const source = helpSources.find((item) => item.id === id);

  if (!source) {
    notFound();
  }

  return (
    <main className="chat-app chat-source-page">
      <article className="chat-source-article">
        <Link className="chat-back" href="/chat">
          <ChatIcon name="arrow" size={18} />
          Back to support chat
        </Link>

        <div className="chat-source-icon">
          <ChatIcon name="book" size={26} />
        </div>

        <span className="chat-eyebrow">{source.category}</span>
        <h1>{source.title}</h1>
        <p>{source.summary}</p>

        <h2>Steps</h2>

        <ol>
          {source.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <small>CreareMind help center · Demo article</small>
      </article>
    </main>
  );
}
