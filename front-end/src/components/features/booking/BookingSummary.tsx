import Button from "../../ui/Button";
import { SearchMark } from "../../ui/RideUI";

type BookingSummaryProps = {
  origin: string;
  destination: string;
  departure: string;
  seats: readonly string[];
  total: number;
  tripName: string;
  reference: string;
  status: "BOOKED" | "CANCEL";
  paid?: boolean;
  ticketUrl?: string;
  pending?: boolean;
  onDownload?: () => void;
  downloading?: boolean;
  onCancel?: () => void;
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  currencyDisplay: "code",
});

export default function BookingSummary({
  origin,
  destination,
  departure,
  seats,
  total,
  tripName,
  reference,
  status,
  paid = false,
  ticketUrl,
  pending = false,
  onCancel,
  onDownload,
  downloading,
}: BookingSummaryProps) {
  return (
    <article className="rounded-[18px] border border-ride-border bg-white p-4 sm:p-7">
      <p className="mb-4 text-sm wrap-anywhere text-ride-muted">Booking reference · {reference}</p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] leading-tight font-bold tracking-tight">{origin} → {destination}</h2>
        <span className="rounded-full bg-ride-light px-3 py-1 text-xs font-semibold">{status === "BOOKED" ? "Confirmed" : "Cancelled"}</span>
      </div>
      <p className="mt-4 text-ride-muted">{departure}</p>
      <p className="mt-3">{seats.length > 0 ? `Seats ${seats.join(", ")} · ` : ""}{tripName}</p>
      <p className="mt-4 text-2xl font-bold">{currency.format(total)} · {paid ? "Paid" : "Unpaid"}</p>
      {(ticketUrl || onDownload || (status === "BOOKED" && onCancel)) && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {ticketUrl && (
            <a href={ticketUrl} download className="inline-flex min-h-[50px] items-center rounded-full bg-ride-forest px-6 text-sm font-semibold text-white hover:bg-ride-forest/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ride-forest">
              Download PDF ticket
            </a>
          )}
          {onDownload && (
            <Button className="min-h-[50px] gap-2 px-6" onClick={onDownload} disabled={downloading}>
              <SearchMark /> {downloading ? "Preparing ticket…" : "Download PDF ticket"}
            </Button>
          )}
          {status === "BOOKED" && onCancel && (
            <Button variant="secondary" onClick={onCancel} disabled={pending} className="px-8">
              {pending ? "Cancelling…" : "Cancel reservation"}
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
