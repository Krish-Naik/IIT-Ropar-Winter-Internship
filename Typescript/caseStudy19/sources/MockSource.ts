import { NewsSource } from "../NewsSource";

export class MockSource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return ["MOCK: Test Article"];
  }
}
