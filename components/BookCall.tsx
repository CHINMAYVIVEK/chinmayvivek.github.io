"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

const CAL_EVENT_PATH = process.env.NEXT_PUBLIC_CALCOM_URL?.trim() ?? "";
const CAL_POPUP_NAMESPACE =
  process.env.NEXT_PUBLIC_CALCOM_NAMESPACE?.trim() ?? "";
const CAL_ORIGIN = "https://app.cal.com";

if (!CAL_EVENT_PATH || !CAL_POPUP_NAMESPACE) {
  throw new Error(
    "Set NEXT_PUBLIC_CALCOM_URL and NEXT_PUBLIC_CALCOM_NAMESPACE before building.",
  );
}

const CAL_EMBED_CONFIG = {
  layout: "month_view",
  useSlotsViewOnSmallScreen: "true",
} as const;
const initializedNamespaces = new Set<string>();

function useCalEmbedUi(namespace: string) {
  useEffect(() => {
    if (initializedNamespaces.has(namespace)) return;
    initializedNamespaces.add(namespace);

    const calApiPromise = getCalApi({ namespace });
    if (namespace === CAL_POPUP_NAMESPACE) {
      window.Cal.config ??= {};
      window.Cal.config.forwardQueryParams = true;
    }
    void calApiPromise.then((calApi) => {
      calApi("ui", {
        hideEventTypeDetails: false,
        layout: CAL_EMBED_CONFIG.layout,
      });
    });
  }, [namespace]);
}

export function BookCallButton({ className, onClick }: { className: string; onClick?: () => void }) {
  useCalEmbedUi(CAL_POPUP_NAMESPACE);

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      aria-haspopup="dialog"
      data-cal-link={CAL_EVENT_PATH}
      data-cal-namespace={CAL_POPUP_NAMESPACE}
      data-cal-origin={CAL_ORIGIN}
      data-cal-config={JSON.stringify(CAL_EMBED_CONFIG)}
    >
      Book a call
    </button>
  );
}
