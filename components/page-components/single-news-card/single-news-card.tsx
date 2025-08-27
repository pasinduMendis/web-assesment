/* eslint-disable @next/next/no-img-element */
import { MarketNewsType } from "@/types/news-type";
import Image from "next/image";
import React from "react";

function SingleNewsCard({ item }: Readonly<{ item: MarketNewsType }>) {
  return (
    <div>
      <Image
        src={
          item.image && item.image.trim() !== ""
            ? item.image
            : "/placeholder-Image.png"
        }
        alt="News Image"
        width={600}
        height={400}
        className="w-full h-auto object-cover rounded-[6px]"
        loading="lazy"
      />
      <p className="font-roboto leading-[130%] text-24 capitalize tracking-[-4%] mt-16">
        {item.headline}
      </p>

      <div className="mt-20">
        <a
          href={item.url}
          className="font-roboto text-15 leading-[100%]"
          target="_blank"
        >
          <div className="h-[30px] flex justify-start items-center">
            <div className="border-b-[1px] border-main-text-color h-[30px] flex items-center">
              <div className="h-fit ">Read Article</div>
            </div>
            <div className="h-[30px] flex items-start">
              <div className="h-[24px]">
                <img src="/arrow.svg" alt="arrow" className="ml-[4px]" />
              </div>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}

export default SingleNewsCard;
