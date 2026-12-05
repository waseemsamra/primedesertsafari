import { code39Svg } from "@/lib/barcode";

export type TicketData = {
  reference?: string | null;
  tour_title?: string | null;
  full_name?: string | null;
  email?: string | null;
  phone?: string | null;
  booking_date?: string | null;
  travelers?: string | null;
  package_option?: string | null;
  vehicle_option?: string | null;
  amount?: number | null;
  currency?: string | null;
  status?: string | null;
};

const money = (b: TicketData) =>
  b.amount != null ? `${b.currency || "AED"} ${Number(b.amount).toLocaleString()}` : "On request";

const row = (label: string, value?: string | number | null) =>
  `<tr><td style="padding:5px 12px 5px 0;color:#64748b;font-size:13px;">${label}</td><td style="padding:5px 0;font-size:13px;color:#1e293b;font-weight:600;">${value ?? "—"}</td></tr>`;

export function ticketBlock(b: TicketData): string {
  const ref = b.reference || "";
  return `
  <div style="margin-top:18px;border:2px dashed #f6a821;border-radius:14px;padding:18px;background:#fffdf7;">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
      <div>
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#94a3b8;">Booking Reference</div>
        <div style="font-size:20px;font-weight:800;color:#0f172a;">${ref || "—"}</div>
      </div>
      <span style="background:#d1fae5;color:#059669;font-weight:700;font-size:12px;padding:5px 12px;border-radius:999px;">${b.status || "Confirmed"}</span>
    </div>
    <table style="border-collapse:collapse;margin:12px 0;">
      ${row("Tour", b.tour_title)}
      ${row("Name", b.full_name)}
      ${row("Date", b.booking_date)}
      ${row("Travelers", b.travelers)}
      ${row("Package", b.package_option)}
      ${row("Vehicle", b.vehicle_option)}
      ${row("Total", money(b))}
    </table>
    <div style="text-align:center;margin-top:10px;">
      ${code39Svg(ref, 70)}
      <div style="font-size:12px;color:#64748b;margin-top:6px;letter-spacing:2px;">${ref}</div>
    </div>
    <p style="font-size:11px;color:#94a3b8;margin:10px 0 0;text-align:center;">Show this ticket (printed or on your phone) at pick-up.</p>
  </div>`;
}