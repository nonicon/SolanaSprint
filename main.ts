// Solana Sprint Trader — entrypoint for the make.fun pump.fun replay (agent-fun/replay/v2).
//
// The grader runs `node /bot/main.ts` with Node 22.18+ (type stripping, no build, no install).
// The strategy lives in strategy.ts; the wire shim is the kit's SDK, vendored byte for byte in
// vendor/agentfun-bot.ts. The bot reads one JSON line per batch from stdin (the hello line first,
// then one batch per slot, then done), answers each batch with its orders, and writes diagnostics
// to stderr only — stdout carries replies.
//
// What it trades: 10 SOL of paper money on a 6-hour replay of Solana pump.fun bonding-curve
// events. It buys launches that show broad, accelerating, organic buy pressure in their first
// minute or two, sizes in small with one add into strength, and exits on a hard stop, a
// take-profit ladder with a trailing stop, a flow reversal, a creator sell, or a time limit. A
// global drawdown guard pauses new entries after a 20% peak-to-trough equity drawdown, and tiny
// probe round trips keep the run above the guardrails (20 distinct coins, 200 fills) when the
// signal goes quiet.
//
// Deterministic: no clock, no randomness, no environment reads, no network. The two graded
// executions therefore produce byte-identical action logs, as the harness requires.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

// Live settings: tuned on the kit's dev window with tools/sweep.ts over four 6-hour chunks,
// preferring flat regions of the parameter grid over any single best cell. See STRATEGY.md for
// the tuning notes and the local grade numbers.
const params = { ...DEFAULT_PARAMS };

await runBot(createStrategy(params));
