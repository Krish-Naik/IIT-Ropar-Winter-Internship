import { Service } from "typedi";
import { NewsSource } from "../NewsSource";

@Service()
export class RSSFeedSource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return [
      "RSS: Breaking News",
      "RSS: Sports Update"
    ];
  }
}

