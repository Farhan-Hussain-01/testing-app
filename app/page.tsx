import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
  <div className="flex gap-6">
    <Link className="text-gray" href="/aa">AA</Link>
    <Link className="text-gray" href="/emended">Emended</Link>
    <Link className="text-gray" href="/kyc">KYC</Link>
  </div>
  );
}
