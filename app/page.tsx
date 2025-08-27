import News from "@/components/pages/news/news";
import { API_KEY } from "@/constants";
import { MarketNewsType } from "@/types/news-type";
import axios from "axios";

async function getMarketNews(): Promise<{
  data: MarketNewsType[];
  isError: boolean;
}> {
  try {
    const response = await axios.get("https://finnhub.io/api/v1/news", {
      params: {
        category: "general",
        token: API_KEY,
      },
    });

    return { data: response.data, isError: false } as {
      data: MarketNewsType[];
      isError: boolean;
    };
  } catch (error) {
    console.error("Error fetching market news:", error);
    return {
      data: [],
      isError: true,
    };
  }
}

export default async function Page() {
  const { data, isError } = await getMarketNews();

  return (
    <div className="bg-background-main">
      <News blogs={data} isError={isError} />
    </div>
  );
}
