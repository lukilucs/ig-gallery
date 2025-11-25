import React from "react";

const Footer = () => {
  return (
    <footer className="mt-10">
      <hr />
      <div className="w-full py-4 px-6 bg-primary text-center text-sm text-white">
        © {new Date().getFullYear()} Ig Gallery. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
