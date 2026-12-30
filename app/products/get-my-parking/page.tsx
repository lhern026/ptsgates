import { permanentRedirect } from "next/navigation";

export default function LegacyParkingPage() {
  permanentRedirect("/products/pts-parking");
}
