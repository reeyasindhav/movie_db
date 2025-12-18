import { Movie, Review, UserStats } from "./types";

export const USER_STATS: UserStats = {
  ratings: 542,
  reviews: 128,
  lists: 45,
  badges: 12,
};

export const WATCHLIST_DATA: Movie[] = [
  {
    id: "1",
    title: "Dune: Part Two",
    year: 2024,
    rating: 8.4,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCYtvzWS7WKxMyiAWcHENpWr8kFbGeynr5M6_4fWNCHxXbmRizZiLTP_jhQ9bVXRv_dmQLJv_EY_pJAPJbjLZPSkKj0vGl6SBAsYxmEU_-vFvcgfK2StQ6k_p9Jg_4JK5A1QRUBoVQaGRGchkIrsN2aeV9ZFHmMEDQI1LsuOcCBr1Mo12glMljzi-jSwSHmziC_XT6cT5DVl28IH3pTB0hodG_piYEpLhgFewU0nO1PGzK2tde-NI2vGb-Jh1hrwqkM3n0w4OGKdtY",
  },
  {
    id: "2",
    title: "Civil War",
    year: 2024,
    rating: 7.9,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZqeKvc2h4OMhqibb5th0IiBjwCvdqz70e9uoX4cEtayqY-mCkT7lszY-7lIXPjHAlyLLLBfT5977qU-G0zKFrB9fPvShUhQLsQLvl2XN3MVzTSnacZAbBICYbl8V2sIKrS7be7r0_TZIKsR_1V4ldXeHgugOh0RsnWxh9AdI1ZV5HKh0M5ePVIN8c7DOHlilvBSNDyiz50ZFRcCptkvjDVKndGCMsfgZ6KncS6DHkf-DPc7qGUIeNFnfAiOplK093TXUcX16SnlA",
  },
  {
    id: "3",
    title: "Challengers",
    year: 2024,
    rating: 8.1,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB7tE9f4IbXroZCxLT1KAhQeill-W6QESGZOPFxSsscStdKe6En7HriZm2Gli9Ph6xiVyKCeuFY40DlqKMg-2QVEKmEIOLhv2YYkrcBQKA0KgmMyi50CGs0WcOOMgAyyr5xkj7drqXlCA5nKfSIz9GfYw074fnWzaMpUmQ94l1P-i6Lu_Cb92f5A2Ymc-5BAtZ_AqKVvfJ6PV4KomvaL4v2rSDqOanDHPxN_Bk9fRGBidCFpmbl5-11B1AtMf_2na9HO1Cr1OXR7xA",
  },
  {
    id: "4",
    title: "The Fall Guy",
    year: 2024,
    rating: 7.2, // Derived guess since not in original HTML text
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA7Vy36sKMAoiIjjii0aa1fr04rb9OXi1E0GiZSnY1LtIc04xXk72Q7J4FoYD3V3Ly9wMpTdE6NLYhKSt_0wguRV2yy7IgxLesWXMLV6dnpM_XESrIMX7oFCCRHW0iApvc2NOolYuD7AQ1ot-cSAj2-G_D-_4FOFrGcIWh4oeIS6lm6SyisvoXeA4uhbC0SnVLFFs6Mx5g51ogwMoXFK3qGG5NS6NMsoIg8QEKdTVuslOOnfpGDgst5sb8k8ihWRd_hgXAScckBw7s",
  },
];

export const REVIEWS_DATA: Review[] = [
  {
    id: "101",
    movieTitle: "Furiosa: A Mad Max Saga",
    timeAgo: "2 hours ago",
    rating: 9,
    text: "A visual masterpiece that expands the lore perfectly. Taylor-Joy is phenomenal in the role...",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBguPv42SKFo1dWHbrhSqpO9apkl4H4P6Lf_LU-R5O2AFfWDGypfsd5mIQQ13L0eYMAhzx1eatC1ud6tTN6y9RuG1EsSGUTM6CTf-hJys59dqGRi5UoevcjOEcry32JWe2nBVhnj20Tls772hNoftiAI2wvPVdHr47w-iaT-TE0gHBJIjUNhri4CTz91yZgwXaQB5iiBxjcuosxiG592jzxuVC5k4CHDcNKu2sz96IBJQUx04Gl7onT3blw_FUye7IHfZbyOBzYhe0",
  },
  {
    id: "102",
    movieTitle: "Kingdom of the Planet of the Apes",
    timeAgo: "Yesterday",
    rating: 7,
    text: "Solid entry, good CGI, but felt a bit dragged in the second act. The ending sets up the future nicely though.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfL1DOnTk3pYT52rFzGH47rptxnT-fsX-By0NqF5YPnMjLlR2Pmnmc1lxxBO9h0fD8U0KfjK27CC-TLEExcMYrrQfIPIaS1z5A3K14QPLmFn-oKKTzDZDSLSp8cngpdc2V8HeINYL64JaSDemGZHeKBhJ2rtpHyYkn6Gb5h8NyLA15fXHAx_BT4xuCQ9tVbYqw1GAZHdK3VZfWhI_KKoGb1ekEdYTvQjnPq7MmWxR4bKdPNRfKNiHWAouEOnamBD0v7NmF0XL3_dg",
  },
];
