export type NewsFullType = {
  id: string;
  title: string;
  author: string;
  contents: string;
  synopsis: string;
};

export type NewsDetailsType = Omit<NewsFullType, "contents">;
