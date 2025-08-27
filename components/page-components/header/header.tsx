import React from "react";

function Header() {
  return (
    <h1 className="text-40 leading-[47px] tablet:text-70 tablet:leading-[98%] font-[400px] uppercase font-serif">
      Latest news
      <br />
      from the world
      <br /> of <span className="font-mono">Finance</span>
    </h1>
  );
}

export default Header;
