import {
  AcpRegistryDriver,
  type AcpRegistryDriverEnv,
} from "@t3tools/provider-acp-registry/server/driver";
import { AntigravityDriver, type AntigravityDriverEnv } from "./Drivers/AntigravityDriver.ts";
import { ClaudeDriver, type ClaudeDriverEnv } from "./Drivers/ClaudeDriver.ts";
import { CodexDriver, type CodexDriverEnv } from "./Drivers/CodexDriver.ts";
import { CursorDriver, type CursorDriverEnv } from "@t3tools/provider-cursor/server";
import { FxDriver, type FxDriverEnv } from "@t3tools/provider-fx/server";
import { OpenCodeDriver, type OpenCodeDriverEnv } from "@t3tools/provider-opencode/server/driver";
import { MuseDriver, type MuseDriverEnv } from "@t3tools/provider-muse/server/driver";
import { PiDriver, type PiDriverEnv } from "@t3tools/provider-pi/server/driver";
import type {
  AnyProviderDriver,
  ProviderUsageReaderEnv,
} from "@t3tools/provider-core/server/driver";
import { KiroDriver, type KiroDriverEnv } from "@t3tools/provider-kiro/server";

export type BuiltInDriversEnv =
  | AcpRegistryDriverEnv
  | AntigravityDriverEnv
  | ClaudeDriverEnv
  | CodexDriverEnv
  | CursorDriverEnv
  | FxDriverEnv
  | KiroDriverEnv
  | OpenCodeDriverEnv
  | PiDriverEnv
  | MuseDriverEnv;

const drivers = [
  CodexDriver,
  ClaudeDriver,
  CursorDriver,
  FxDriver,
  OpenCodeDriver,
  AntigravityDriver,
  KiroDriver,
  PiDriver,
  MuseDriver,
  AcpRegistryDriver,
] as const;

export type BuiltInUsageReadersEnv = ProviderUsageReaderEnv<(typeof drivers)[number]>;
export const BUILT_IN_DRIVERS: ReadonlyArray<
  AnyProviderDriver<BuiltInDriversEnv, BuiltInUsageReadersEnv>
> = drivers;

// Preserve first-record precedence for overlapping native histories.
const precedence = new Map<string, number>(
  [
    ClaudeDriver,
    CodexDriver,
    PiDriver,
    OpenCodeDriver,
    MuseDriver,
    AntigravityDriver,
    CursorDriver,
  ].map((driver, index) => [driver.driverKind, index]),
);
export const BUILT_IN_USAGE_DRIVERS = BUILT_IN_DRIVERS.filter(
  (driver) => driver.usage !== undefined,
).toSorted(
  (a, b) =>
    (precedence.get(a.driverKind) ?? precedence.size) -
    (precedence.get(b.driverKind) ?? precedence.size),
);
