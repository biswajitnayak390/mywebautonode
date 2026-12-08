"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import type { ChatOpenRequest } from "./SimpleChatbot";

export default function ChatLauncher() {
  const [Chat, setChat] = useState<ComponentType<{ request: ChatOpenRequest }> | null>(null);
  const [request, setRequest] = useState<ChatOpenRequest | null>(null);
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);
  const loaded = useRef(false);

  function open(details: ChatOpenRequest) {
    setRequest(details);
    if (loaded.current || loading.current) return;
    loading.current = true;
    setFailed(false);
    import("./SimpleChatbot")
      .then(({ default: Component }) => {
        loaded.current = true;
        setChat(() => Component);
      })
      .catch(() => setFailed(true))
      .finally(() => { loading.current = false; });
  }

  useEffect(() => {
    function onOpen(event: Event) {
      const details = (event as CustomEvent<ChatOpenRequest>).detail;
      open({ origin: details?.origin, topic: details?.topic });
    }
    window.addEventListener("open-chatbot", onOpen);
    return () => window.removeEventListener("open-chatbot", onOpen);
  }, []);

  if (Chat && request) return <Chat request={request} />;

  return (
    <div className="autonode-chat-dock">
      <button
        type="button"
        className="autonode-chat-trigger"
        aria-haspopup="dialog"
        aria-expanded={false}
        aria-busy={!!request && !failed}
        onClick={event => {
          if (loading.current) return;
          open({ origin: event.currentTarget, topic: failed ? request?.topic : undefined });
        }}
      >
        {failed ? "Retry chat" : request ? "Loading chat…" : "Chat with AutonodeAI"}
      </button>
      {failed && <a className="btn btn-light mt-2" href="/contact">Contact us instead</a>}
    </div>
  );
}
