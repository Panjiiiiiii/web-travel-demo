"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { formatRupiah, formatTanggal } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export type RouteOption = { slug: string; name: string; price: number; departures: string[] };

type Values = {
  nama: string;
  whatsapp: string;
  rute: string;
  jam: string;
  tanggal: string;
  penumpang: string;
  alamat: string;
  catatan: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const MAX_PAX = 14;

function todayIso() {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function normalizePhone(v: string) {
  return v.replace(/[\s\-().]/g, "");
}

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.nama.trim().length < 3) e.nama = "Mohon isi nama lengkap (minimal 3 huruf).";
  if (!/^(\+62|62|0)8\d{7,11}$/.test(normalizePhone(v.whatsapp)))
    e.whatsapp = "Nomor WhatsApp tidak valid. Contoh: 081234567890.";
  if (!v.rute) e.rute = "Silakan pilih rute perjalanan.";
  if (!v.tanggal) e.tanggal = "Silakan pilih tanggal keberangkatan.";
  else if (v.tanggal < todayIso()) e.tanggal = "Tanggal keberangkatan tidak boleh di masa lalu.";
  const pax = Number(v.penumpang);
  if (!Number.isInteger(pax) || pax < 1 || pax > MAX_PAX)
    e.penumpang = `Jumlah penumpang 1–${MAX_PAX} orang. Lebih dari itu, gunakan layanan carter.`;
  if (v.alamat.trim().length < 10) e.alamat = "Mohon isi alamat jemput yang lengkap (jalan, nomor, patokan).";
  return e;
}

function buildMessage(v: Values, route: RouteOption | undefined) {
  const pax = Number(v.penumpang);
  const [y, m, d] = v.tanggal.split("-").map(Number);
  const hari = HARI[new Date(y, m - 1, d).getDay()];
  const lines = [
    "Halo Maju Jaya Tour & Travel, saya ingin *pesan kursi travel reguler*.",
    "",
    `*Nama:* ${v.nama.trim()}`,
    `*No. WhatsApp:* ${normalizePhone(v.whatsapp)}`,
    `*Rute:* ${route?.name ?? v.rute}`,
    `*Tanggal:* ${hari}, ${formatTanggal(v.tanggal)}`,
    `*Jam berangkat:* ${v.jam || "Menyesuaikan"}`,
    `*Jumlah penumpang:* ${pax} orang`,
    `*Alamat jemput:* ${v.alamat.trim()}`,
  ];
  if (v.catatan.trim()) lines.push(`*Catatan:* ${v.catatan.trim()}`);
  if (route) lines.push(`*Estimasi harga:* ${formatRupiah(route.price * pax)} (${formatRupiah(route.price)} x ${pax})`);
  lines.push("", "Mohon konfirmasi ketersediaan kursinya. Terima kasih.");
  return lines.join("\n");
}

const FIELD =
  "mt-1.5 block min-h-[52px] w-full rounded-xl border-2 border-cream-deep bg-white px-4 text-base text-dark placeholder:text-[#6b737c] focus:border-dark focus:outline-none aria-[invalid=true]:border-[#b3261e]";

/**
 * "Pesan Kursi" form. Nothing is stored: on submit it validates on the client,
 * builds a formatted message and opens WhatsApp (wa.me) with it prefilled.
 */
export function BookingForm({ routes, defaultRoute = "" }: { routes: RouteOption[]; defaultRoute?: string }) {
  const uid = useId();
  const dateRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({
    nama: "",
    whatsapp: "",
    rute: defaultRoute,
    jam: "",
    tanggal: "",
    penumpang: "1",
    alamat: "",
    catatan: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  // Set min date after hydration (avoids rendering a build-time date into static HTML).
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = todayIso();
  }, []);

  const route = routes.find((r) => r.slug === values.rute);
  const pax = Number(values.penumpang) || 0;

  function update<K extends keyof Values>(key: K, val: string) {
    setValues((prev) => ({ ...prev, [key]: val, ...(key === "rute" ? { jam: "" } : {}) }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const firstInvalid = Object.keys(errs)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      setSent(false);
      return;
    }
    const url = waLink(buildMessage(values, route));
    // Open WhatsApp in a new tab; fall back to same-tab navigation if a popup blocker interferes.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.assign(url);
    setSent(true);
  }

  const id = (k: string) => `${uid}-${k}`;
  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="mt-1 text-sm font-medium text-[#b3261e]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Values, hint?: boolean) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": [errors[k] ? id(`${k}-err`) : "", hint ? id(`${k}-hint`) : ""].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4 rounded-[var(--radius-card)] bg-white p-5 shadow-sm ring-1 ring-black/5 md:grid-cols-2 md:p-8">
      <div>
        <label htmlFor={id("nama")} className="font-semibold">Nama lengkap</label>
        <input id={id("nama")} name="nama" autoComplete="name" className={FIELD} value={values.nama} onChange={(e) => update("nama", e.target.value)} aria-required="true" {...aria("nama")} />
        {err("nama")}
      </div>
      <div>
        <label htmlFor={id("whatsapp")} className="font-semibold">Nomor WhatsApp</label>
        <input id={id("whatsapp")} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="08xxxxxxxxxx" className={FIELD} value={values.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} aria-required="true" {...aria("whatsapp")} />
        {err("whatsapp")}
      </div>
      <div>
        <label htmlFor={id("rute")} className="font-semibold">Rute</label>
        <select id={id("rute")} name="rute" className={FIELD} value={values.rute} onChange={(e) => update("rute", e.target.value)} aria-required="true" {...aria("rute")}>
          <option value="">Pilih rute</option>
          {routes.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.name} ({formatRupiah(r.price)})
            </option>
          ))}
        </select>
        {err("rute")}
      </div>
      <div>
        <label htmlFor={id("jam")} className="font-semibold">Jam berangkat <span className="font-normal text-muted">(opsional)</span></label>
        <select id={id("jam")} name="jam" className={FIELD} value={values.jam} onChange={(e) => update("jam", e.target.value)} disabled={!route}>
          <option value="">{route ? "Pilih jam" : "Pilih rute dulu"}</option>
          {route?.departures.map((t) => (
            <option key={t} value={`${t} WIB`}>
              {t} WIB
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={id("tanggal")} className="font-semibold">Tanggal berangkat</label>
        <input ref={dateRef} id={id("tanggal")} name="tanggal" type="date" className={FIELD} value={values.tanggal} onChange={(e) => update("tanggal", e.target.value)} aria-required="true" {...aria("tanggal")} />
        {err("tanggal")}
      </div>
      <div>
        <label htmlFor={id("penumpang")} className="font-semibold">Jumlah penumpang</label>
        <input id={id("penumpang")} name="penumpang" type="number" inputMode="numeric" min={1} max={MAX_PAX} className={FIELD} value={values.penumpang} onChange={(e) => update("penumpang", e.target.value)} aria-required="true" {...aria("penumpang")} />
        {err("penumpang")}
      </div>
      <div className="md:col-span-2">
        <label htmlFor={id("alamat")} className="font-semibold">Alamat jemput</label>
        <textarea id={id("alamat")} name="alamat" rows={3} autoComplete="street-address" placeholder="Nama jalan, nomor rumah, kelurahan, patokan" className={`${FIELD} py-3`} value={values.alamat} onChange={(e) => update("alamat", e.target.value)} aria-required="true" {...aria("alamat", true)} />
        <p id={id("alamat-hint")} className="mt-1 text-sm text-muted">Setelah chat terbuka, Anda juga bisa mengirim lokasi dari Google Maps.</p>
        {err("alamat")}
      </div>
      <div className="md:col-span-2">
        <label htmlFor={id("catatan")} className="font-semibold">Catatan <span className="font-normal text-muted">(opsional)</span></label>
        <input id={id("catatan")} name="catatan" className={FIELD} placeholder="Misal: bawa 2 koper, minta duduk depan" value={values.catatan} onChange={(e) => update("catatan", e.target.value)} />
      </div>
      <div className="md:col-span-2">
        <p className="text-sm text-muted" aria-live="polite">
          {route && pax > 0 && pax <= MAX_PAX ? (
            <>Estimasi: <strong className="text-dark">{formatRupiah(route.price * pax)}</strong> untuk {pax} orang.</>
          ) : (
            "Harga per orang, sudah termasuk jemput dan antar sampai alamat."
          )}
        </p>
        <button type="submit" className="mt-3 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-wa px-4 text-base font-semibold text-white md:text-lg transition hover:brightness-110 active:scale-[.98]">
          <WhatsAppIcon /> Kirim Pesanan via WhatsApp
        </button>
        <p className="mt-2 text-sm text-muted" role="status">
          {sent
            ? "WhatsApp sudah dibuka dengan pesan pesanan Anda. Tekan kirim di WhatsApp untuk menyelesaikan."
            : "Data tidak disimpan di situs ini; pesanan dikirim langsung ke WhatsApp admin."}
        </p>
      </div>
    </form>
  );
}
