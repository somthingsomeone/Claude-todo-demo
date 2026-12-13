"use client";

import { type Doctor, callLink, whatsappLink } from "@/lib/doctors";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/**
 * The two ways to reach the clinic: WhatsApp (the ink plate, counted as a click: count + date only)
 * and a phone call (the clinic phone, else its WhatsApp number; nothing is recorded).
 */
export function ContactButtons({ doctor, long = false }: { doctor: Doctor; long?: boolean }) {
  const wa = whatsappLink(doctor);
  const tel = callLink(doctor);
  const off = doctor.demo ? "غير متاح في الملف التجريبي" : "غير متاح";
  return (
    <>
      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="cta cta--wa"
          onClick={() => {
            const url = `/api/clicks/${encodeURIComponent(doctor.slug)}`;
            if (!navigator.sendBeacon?.(url)) fetch(url, { method: "POST", keepalive: true }).catch(() => {});
          }}
        >
          <WhatsAppIcon size={20} />
          {long ? "تواصل عبر واتساب" : "واتساب"}
        </a>
      ) : (
        <span className="cta cta--wa" aria-disabled="true" title={off}>
          <WhatsAppIcon size={20} />
          واتساب
        </span>
      )}
      {tel ? (
        <a href={tel} className="cta cta--call">
          <PhoneIcon size={19} />
          اتصال
        </a>
      ) : (
        <span className="cta cta--call" aria-disabled="true" title={off}>
          <PhoneIcon size={19} />
          اتصال
        </span>
      )}
    </>
  );
}
