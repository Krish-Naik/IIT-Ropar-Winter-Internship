import { Service, Inject } from "typedi";
import { NewsSource } from "./NewsSource";
import { NEWS_SOURCE_TOKEN } from "./tokens";

@Service()
export class NewsAggregator {
  constructor(
    @Inject(NEWS_SOURCE_TOKEN)
    private source: NewsSource
  ) {}

  async getLatestArticles() {
    const articles = await this.source.fetchArticles();
    articles.forEach(a => console.log(a));
  }
}
