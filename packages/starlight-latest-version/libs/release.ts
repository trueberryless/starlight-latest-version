import { getSecret } from "astro:env/server";
import config from "virtual:starlight-latest-version/config";

import { getReleasePageUrl } from "./source";
import {
  type StarlightLatestVersionContext,
  fetchLatestVersion,
} from "./version";

export function getLatestVersion(): Promise<StarlightLatestVersionContext> {
  return fetchLatestVersion(config, getSecret("GITHUB_TOKEN"));
}

export function getLatestReleasePageUrl(): string {
  return getReleasePageUrl(config.source);
}
