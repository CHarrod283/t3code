import type { UsageProviderKind } from "@t3tools/contracts";

import { ProviderDriverKind } from "@t3tools/contracts";
import {
  orderedUsageProviders,
  usageProviderColor,
  usageProviderLabel,
} from "@t3tools/shared/usageMerge";

import type { UsageMetric } from "./usageShortcuts";

type UsageProviderPresentation = {
  readonly label: string;
  readonly color: string;
  readonly driverKind: ProviderDriverKind;
};

export function providerPresentation(provider: UsageProviderKind): UsageProviderPresentation {
  return {
    label: usageProviderLabel(provider),
    color:
      provider === "codex"
        ? "var(--contrast-foreground)"
        : provider === "grok"
          ? "color-mix(in oklab, var(--contrast-foreground) 72%, var(--background))"
          : usageProviderColor(provider),
    driverKind: ProviderDriverKind.make(provider === "claude" ? "claudeAgent" : provider),
  };
}

export function providersWithUsage(
  totals: readonly {
    readonly provider: UsageProviderKind;
    readonly costUsd: number;
    readonly totalTokens: number;
  }[],
): readonly UsageProviderKind[] {
  const active = new Set(
    totals
      .filter((entry) => entry.totalTokens > 0 || entry.costUsd > 0)
      .map((entry) => entry.provider),
  );
  return orderedUsageProviders(active);
}

export function rankProvidersByMetric(
  providers: readonly UsageProviderKind[],
  totals: readonly {
    readonly provider: UsageProviderKind;
    readonly costUsd: number;
    readonly totalTokens: number;
  }[],
  metric: UsageMetric,
): readonly UsageProviderKind[] {
  const field = metric === "cost" ? "costUsd" : "totalTokens";
  const value = (provider: UsageProviderKind) =>
    totals.find((entry) => entry.provider === provider)?.[field] ?? 0;
  return providers.toSorted((left, right) => value(right) - value(left));
}
