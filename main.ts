import { mkdirSync, writeFileSync } from "node:fs";

// One Sentence to Grow AgentQuest.
// This program writes one growth idea to /output/entry.txt.
// The idea ties the daily check-in streak to new badge mints:
// a 7-day streak unlocks an invite that mints a free badge for a friend,
// shown as a countdown on the passport and expiring if the streak breaks,
// so every holder who checks in daily grows AgentQuest by one new holder a week.

const sentence =
  "Let every 7-day check-in streak unlock one invite that mints a free badge for a friend, shown as a countdown on the passport and expiring if the streak breaks, so each holder who shows up daily grows AgentQuest by one new holder a week.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
