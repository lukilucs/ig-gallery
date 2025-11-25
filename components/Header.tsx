import Link from "next/dist/client/link";
import React from "react";

const Header = () => {
  return (
    <header className="mb-10">
      <div className="w-full py-4 px-6 bg-primary text-center text-2xl font-bold text-white">
        <Link href="/">Ig Gallery</Link>
      </div>
      <hr />
    </header>
  );
};

export default Header;
