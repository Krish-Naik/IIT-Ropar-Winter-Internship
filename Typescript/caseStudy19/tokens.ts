import { Token } from "typedi";
import { NewsSource } from "./NewsSource";

export const NEWS_SOURCE_TOKEN = new Token<NewsSource>("news.source");
