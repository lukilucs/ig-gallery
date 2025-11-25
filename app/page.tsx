import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-primary h-[600px] grid grid-cols-3">
      <div className="flex justify-center items-center">
        <Link
          href="/photos"
          className="text-black text-center p-5 rounded-lg bg-accent hover:bg-accent/70"
        >
          Go to Gallery
        </Link>
      </div>
      <div className="flex justify-center items-center">
        <Link
          href="/videos"
          className="text-black text-center p-5 rounded-lg bg-accent hover:bg-accent/70"
        >
          Go to Videos
        </Link>
      </div>
      <div className="flex justify-center items-center">
        <Link
          href="/carrusel"
          className="text-black text-center p-5 rounded-lg bg-accent hover:bg-accent/70"
        >
          Go to Carrusel
        </Link>
      </div>
    </div>
  );
}
