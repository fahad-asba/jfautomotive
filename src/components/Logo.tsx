import Image from "next/image";

/* Janz Performance logo (from janzperformance.co.uk). Light grey + blue artwork,
   so it must sit on a dark background. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/img/janz/janz-performance-logo.png"
      alt="Janz Performance"
      width={908}
      height={302}
      priority
      className={className}
    />
  );
}
