"use client";

import React, { memo, useMemo } from "react";
import ErrorModal from "@/components/page-components/error-modal/error-modal";
import Header from "@/components/page-components/header/header";
import Logo from "@/components/page-components/logo/logo";
import SingleNewsCard from "@/components/page-components/single-news-card/single-news-card";
import useMediaQuery from "@/hooks/use-media-query";
import { MarketNewsType } from "@/types/news-type";

const MemoSingleNewsCard = memo(SingleNewsCard);

function News({
  blogs,
  isError,
}: Readonly<{ blogs: MarketNewsType[]; isError: boolean }>) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const className = useMemo(() => {
    if (isDesktop) {
      return "col-span-3";
    }
    return "col-span-12";
  }, [isDesktop]);
  return (
    <>
      <ErrorModal isOpen={isError} />
      <div className="tablet:mx-60 mx-20 grid grid-cols-12 gap-x-4">
        <div className="col-span-12 my-44">
          <Logo />
        </div>
        <div className="col-span-12 mb-44">
          <Header />
        </div>
        <>
          {blogs.map((item, index) => (
            <div
              key={item.id}
              className={`${
                isDesktop && index === 0 ? "col-span-6" : className
              } mb-60`}
            >
              <MemoSingleNewsCard item={item} />
            </div>
          ))}
        </>
      </div>
    </>
  );
}

export default News;
