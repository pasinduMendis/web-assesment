import Image from "next/image";
import React from "react";

function Logo() {
  return (
    <div className="w-full">
      <Image
        src="/logo.png"
        width={200}
        height={48.2}
        alt="Logo"
        className="h-[48.2px] w-[200px] mx-auto"
      />
    </div>
  );
}

export default Logo;
