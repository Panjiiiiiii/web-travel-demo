import { waLink } from "@/lib/whatsapp";
import { ButtonLink } from "./Button";
import { WhatsAppIcon } from "./icons";

export function CtaBanner({
  title = "Siap berangkat? Amankan kursi Anda sekarang",
  text = "Admin kami siap membantu setiap hari pukul 07.00–21.00 WIB. Konfirmasi jadwal dan harga hanya dalam beberapa menit.",
  message = "Halo Maju Jaya, saya ingin memesan travel. Mohon info jadwal terdekat.",
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section aria-labelledby="cta-judul" className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-[var(--radius-card)] bg-dark p-6 text-cream md:flex md:items-center md:justify-between md:gap-8 md:p-10">
        <div>
          <h2 id="cta-judul" className="text-2xl font-bold text-white md:text-3xl">
            {title}
          </h2>
          <p className="mt-2 max-w-xl text-cream/85">{text}</p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-0 md:shrink-0">
          <ButtonLink href="/travel-reguler#pesan-kursi">Pesan Kursi</ButtonLink>
          <ButtonLink href={waLink(message)} external variant="whatsapp">
            <WhatsAppIcon /> Tanya via WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
