import { PDFDocument } from "pdf-lib";
import { isPaid } from "@/services/bookings.service";
import type { Booking } from "@/services/bookings.service";
import { originOf, priceLabel, tripDate, tripName, tripTime } from "@/services/trips.service";

export async function downloadTicket(booking: Booking) {
  const { trip } = booking;
  const canvas = document.createElement("canvas");
  canvas.width = 1190;
  canvas.height = 1684;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Ticket generation is unavailable in this browser.");

  const left = 90;
  const maxWidth = canvas.width - 2 * left;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#17392e";
  context.fillRect(0, 0, canvas.width, 175);
  context.fillStyle = "#def08e";
  context.font = "bold 54px Arial, sans-serif";
  context.fillText("SwiftRide", left, 112);

  context.fillStyle = "#17392e";
  context.font = "bold 50px Arial, sans-serif";
  context.fillText("Reservation ticket", left, 285, maxWidth);
  context.font = "32px Arial, sans-serif";
  const lines = [
    `Booking reference: ${booking.bookNumber}`,
    `${originOf(trip)} → ${trip.route.destination}`,
    tripName(trip),
    `Departure: ${tripDate(trip.departureAt)} at ${tripTime(trip.departureAt)}`,
    `Arrival: ${tripDate(trip.arriveAt)} at ${tripTime(trip.arriveAt)}`,
    "All times are Cambodia local time.",
    `Total: ${priceLabel(booking.totalAmount)} · ${isPaid(booking) ? "Paid" : "Pay at station"}`,
    "",
    "Passengers",
    ...booking.passengers.map(({ name, seat, ticketNumber }) =>
      [name, seat ? `Seat ${seat.seatNumber}` : null, ticketNumber].filter(Boolean).join(" · ")),
  ];
  lines.forEach((line, index) => context.fillText(line, left, 355 + index * 49, maxWidth));

  const pdf = await PDFDocument.create();
  pdf.setTitle(`SwiftRide ticket ${booking.bookNumber}`);
  const page = pdf.addPage([595, 842]);
  const artwork = await pdf.embedPng(canvas.toDataURL("image/png"));
  page.drawImage(artwork, { x: 0, y: 0, width: 595, height: 842 });
  const bytes = await pdf.save();
  const url = URL.createObjectURL(new Blob([Uint8Array.from(bytes)], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `SwiftRide-${booking.bookNumber.replace(/[^a-z0-9-]/gi, "_")}.pdf`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
