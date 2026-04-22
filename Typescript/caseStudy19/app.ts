import "reflect-metadata";
import { Container } from "typedi";
import { NEWS_SOURCE_TOKEN } from "./tokens";
import { APISource } from "./sources/APISource";
import { RSSFeedSource } from "./sources/RSSFeedSource";
import { NewsAggregator } from "./NewsAggregator";
import { MockSource } from "./sources/MockSource";

// Register which implementation to use
Container.set(NEWS_SOURCE_TOKEN, new RSSFeedSource());

// Container.set(NEWS_SOURCE_TOKEN, new APISource());

// Container.set(NEWS_SOURCE_TOKEN, new MockSource());

const aggregator = Container.get(NewsAggregator);
aggregator.getLatestArticles();
