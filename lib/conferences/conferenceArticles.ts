export type ConferenceArticle = {
  slug: string;
  title: string;
  paragraphs: string[];
  sources: { label: string; url: string }[];
  wordCount: number;
};
