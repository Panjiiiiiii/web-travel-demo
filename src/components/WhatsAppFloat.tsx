import { DEFAULT_WA_MESSAGE, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

/** Floating WhatsApp button, rendered once in the root layout (all pages). */
export function WhatsAppFloat() {
  return (
    <a
      href={waLink(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp dengan admin Maju Jaya Tour & Travel"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 inline-flex min-h-[56px] min-w-[56px] items-center justify-center gap-2 rounded-full bg-wa px-4 text-white shadow-lg shadow-black/25 transition hover:brightness-110 md:px-5"
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden font-semibold md:inline">Chat WhatsApp</span>
    </a>
  );
}
