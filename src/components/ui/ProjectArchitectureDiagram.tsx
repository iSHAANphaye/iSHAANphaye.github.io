"use client";

import { useMemo } from "react";

interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: "default" | "focal" | "data" | "edge" | "security";
  zone?: string;
}

interface ArchEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  path?: string;
  labelPos?: [number, number];
}

interface ArchZone {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface DiagramSpec {
  zones: ArchZone[];
  nodes: ArchNode[];
  edges: ArchEdge[];
  legend: { label: string; color: string }[];
}

const DIAGRAMS: Record<string, DiagramSpec> = {
  evalforge: {
    zones: [
      { label: "INGESTION & ANTI-CHEAT", x: 14, y: 18, w: 196, h: 210 },
      { label: "HERMETIC SANDBOX POOL (<150MS)", x: 234, y: 18, w: 304, h: 210 },
      { label: "GRADING & TELEMETRY", x: 562, y: 18, w: 204, h: 210 },
    ],
    nodes: [
      {
        id: "task",
        label: "task.yaml Suite",
        sublabel: "30 Python & C++20 Tasks",
        x: 28,
        y: 58,
        w: 168,
        h: 58,
        tone: "edge",
      },
      {
        id: "ast",
        label: "AST Anti-Cheat",
        sublabel: "Disqualify Reward Hacks",
        x: 28,
        y: 146,
        w: 168,
        h: 56,
        tone: "security",
      },
      {
        id: "pool",
        label: "Warm Docker Pool",
        sublabel: "net=none · tmpfs · cap_drop",
        x: 252,
        y: 58,
        w: 268,
        h: 58,
        tone: "focal",
      },
      {
        id: "runner",
        label: "Isolated Test Runner",
        sublabel: "256MB RAM · 64 PIDs · 2s",
        x: 252,
        y: 146,
        w: 268,
        h: 56,
        tone: "default",
      },
      {
        id: "rubric",
        label: "4-Axis Rubric",
        sublabel: "40 / 30 / 20 / 10 Weighted",
        x: 578,
        y: 58,
        w: 172,
        h: 58,
        tone: "focal",
      },
      {
        id: "telemetry",
        label: "pass@k + SQLite",
        sublabel: "Unbiased JSONL Stream",
        x: 578,
        y: 146,
        w: 172,
        h: 56,
        tone: "data",
      },
    ],
    edges: [
      {
        from: "task",
        to: "ast",
        label: "Parse",
        path: "M 112 116 V 146",
        labelPos: [134, 131],
      },
      {
        from: "ast",
        to: "pool",
        label: "Clean",
        path: "M 196 174 H 214 Q 222 174 222 166 V 95 Q 222 87 230 87 H 252",
        labelPos: [222, 74],
      },
      {
        from: "pool",
        to: "runner",
        label: "<150ms",
        path: "M 386 116 V 146",
        labelPos: [414, 131],
      },
      {
        from: "runner",
        to: "rubric",
        label: "Results",
        path: "M 520 174 H 540 Q 548 174 548 166 V 95 Q 548 87 556 87 H 578",
        labelPos: [548, 74],
      },
      {
        from: "rubric",
        to: "telemetry",
        label: "Log",
        dashed: true,
        path: "M 664 116 V 146",
        labelPos: [684, 131],
      },
    ],
    legend: [
      { label: "Sandbox & Rubric", color: "#3b82f6" },
      { label: "AST Anti-Cheat", color: "#f59e0b" },
      { label: "pass@k Telemetry", color: "#8b5cf6" },
    ],
  },
  agentbox: {
    zones: [
      { label: "HOST MCP CONTROL PLANE", x: 14, y: 18, w: 222, h: 210 },
      { label: "ALPINE SANDBOX POOL (<80MS)", x: 260, y: 18, w: 282, h: 210 },
      { label: "CONTEXT & STATE", x: 566, y: 18, w: 200, h: 210 },
    ],
    nodes: [
      {
        id: "mcp",
        label: "TypeScript MCP",
        sublabel: "Zod Tool Schemas",
        x: 30,
        y: 58,
        w: 190,
        h: 58,
        tone: "edge",
      },
      {
        id: "policy",
        label: "Policy Sanitizer",
        sublabel: "Traversal & Env Scrub",
        x: 30,
        y: 146,
        w: 190,
        h: 56,
        tone: "security",
      },
      {
        id: "ipc",
        label: "Python AsyncIO Pool",
        sublabel: "UDS / Loopback IPC (K=3)",
        x: 278,
        y: 58,
        w: 246,
        h: 58,
        tone: "default",
      },
      {
        id: "alpine",
        label: "Alpine 3.19 Container",
        sublabel: "128MB · 64 PIDs · 0.5 vCPU",
        x: 278,
        y: 146,
        w: 246,
        h: 56,
        tone: "focal",
      },
      {
        id: "guard",
        label: "16KB Token Guard",
        sublabel: "Head/Tail Truncator",
        x: 582,
        y: 58,
        w: 168,
        h: 58,
        tone: "focal",
      },
      {
        id: "dag",
        label: "Trajectory DAG",
        sublabel: "15 Eval Scenarios",
        x: 582,
        y: 146,
        w: 168,
        h: 56,
        tone: "data",
      },
    ],
    edges: [
      {
        from: "mcp",
        to: "policy",
        label: "Validate",
        path: "M 125 116 V 146",
        labelPos: [152, 131],
      },
      {
        from: "policy",
        to: "ipc",
        label: "UDS",
        path: "M 220 174 H 238 Q 246 174 246 166 V 95 Q 246 87 254 87 H 278",
        labelPos: [246, 74],
      },
      {
        from: "ipc",
        to: "alpine",
        label: "<80ms",
        path: "M 401 116 V 146",
        labelPos: [426, 131],
      },
      {
        from: "alpine",
        to: "guard",
        label: "Stdout",
        path: "M 524 174 H 544 Q 552 174 552 166 V 95 Q 552 87 560 87 H 582",
        labelPos: [552, 74],
      },
      {
        from: "guard",
        to: "dag",
        label: "JSONL",
        dashed: true,
        path: "M 666 116 V 146",
        labelPos: [690, 131],
      },
    ],
    legend: [
      { label: "Alpine Sandbox & Guard", color: "#3b82f6" },
      { label: "Policy Sanitizer", color: "#f59e0b" },
      { label: "DAG Telemetry", color: "#8b5cf6" },
    ],
  },
  raftlite: {
    zones: [
      { label: "CLIENT & CHAOS", x: 14, y: 18, w: 186, h: 210 },
      { label: "RAFT CONSENSUS CORE (GO 1.22)", x: 224, y: 18, w: 326, h: 210 },
      { label: "WAL & STATE MACHINE", x: 574, y: 18, w: 192, h: 210 },
    ],
    nodes: [
      {
        id: "client",
        label: "gRPC Client (raftctl)",
        sublabel: "Put / Get / CAS / Delete",
        x: 28,
        y: 58,
        w: 158,
        h: 58,
        tone: "edge",
      },
      {
        id: "netem",
        label: "netem Chaos Hook",
        sublabel: "Partitions · Drop · Jitter",
        x: 28,
        y: 146,
        w: 158,
        h: 56,
        tone: "security",
      },
      {
        id: "leader",
        label: "Raft Leader Node",
        sublabel: "50ms Heartbeat · §5.4",
        x: 242,
        y: 58,
        w: 142,
        h: 58,
        tone: "focal",
      },
      {
        id: "peers",
        label: "Follower Quorum",
        sublabel: "Fast Term Backtracking",
        x: 400,
        y: 58,
        w: 134,
        h: 58,
        tone: "default",
      },
      {
        id: "commit",
        label: "Majority Commit",
        sublabel: "N/2 + 1 MatchIndex",
        x: 314,
        y: 146,
        w: 162,
        h: 56,
        tone: "default",
      },
      {
        id: "wal",
        label: "CRC32 Binary WAL",
        sublabel: "fsync() · Torn Truncate",
        x: 590,
        y: 58,
        w: 160,
        h: 58,
        tone: "security",
      },
      {
        id: "kv",
        label: "Linearizable KV",
        sublabel: "Session Dedup applyCh",
        x: 590,
        y: 146,
        w: 160,
        h: 56,
        tone: "data",
      },
    ],
    edges: [
      {
        from: "client",
        to: "leader",
        label: "Propose",
        path: "M 186 87 H 242",
        labelPos: [214, 74],
      },
      {
        from: "netem",
        to: "leader",
        label: "Intercept",
        dashed: true,
        path: "M 186 174 H 204 Q 212 174 212 166 V 104 Q 212 96 220 96 H 242",
        labelPos: [210, 134],
      },
      {
        from: "leader",
        to: "peers",
        label: "Append",
        path: "M 384 87 H 400",
      },
      {
        from: "peers",
        to: "wal",
        label: "Persist",
        path: "M 534 87 H 590",
        labelPos: [562, 74],
      },
      {
        from: "peers",
        to: "commit",
        label: "Ack",
        path: "M 467 116 V 136 Q 467 144 459 144 H 395 V 146",
      },
      {
        from: "commit",
        to: "kv",
        label: "applyCh",
        path: "M 476 174 H 590",
        labelPos: [533, 162],
      },
    ],
    legend: [
      { label: "Raft Leader Core", color: "#3b82f6" },
      { label: "CRC32 WAL & netem", color: "#f59e0b" },
      { label: "Linearizable KV", color: "#8b5cf6" },
    ],
  },
  streampulse: {
    zones: [
      { label: "UPSTREAM & GUARD", x: 14, y: 18, w: 204, h: 210 },
      { label: "DEDUP & MICRO-BATCHER (GO)", x: 242, y: 18, w: 300, h: 210 },
      { label: "PARTITIONED SINK & OBS", x: 566, y: 18, w: 200, h: 210 },
    ],
    nodes: [
      {
        id: "kafka",
        label: "Kafka KRaft Pool",
        sublabel: "10k–25k events/sec",
        x: 28,
        y: 58,
        w: 176,
        h: 58,
        tone: "edge",
      },
      {
        id: "validator",
        label: "JSON + 64KB Guard",
        sublabel: "Poison-Pill → events.dlq",
        x: 28,
        y: 146,
        w: 176,
        h: 56,
        tone: "security",
      },
      {
        id: "lru",
        label: "LRU Ring Dedup",
        sublabel: "<1µs Event-ID Filter",
        x: 258,
        y: 58,
        w: 268,
        h: 58,
        tone: "default",
      },
      {
        id: "batcher",
        label: "Dual-Trigger Batcher",
        sublabel: ">=500 Records OR >=50ms",
        x: 258,
        y: 146,
        w: 268,
        h: 56,
        tone: "focal",
      },
      {
        id: "pg",
        label: "PostgreSQL 16 Sink",
        sublabel: "pgx/v5 · <20ms P99",
        x: 582,
        y: 58,
        w: 168,
        h: 58,
        tone: "data",
      },
      {
        id: "prom",
        label: "Prometheus + Offset",
        sublabel: "At-Least-Once Commit",
        x: 582,
        y: 146,
        w: 168,
        h: 56,
        tone: "focal",
      },
    ],
    edges: [
      {
        from: "kafka",
        to: "validator",
        label: "Stream",
        path: "M 116 116 V 146",
        labelPos: [142, 131],
      },
      {
        from: "validator",
        to: "lru",
        label: "Valid",
        path: "M 204 174 H 222 Q 230 174 230 166 V 95 Q 230 87 238 87 H 258",
        labelPos: [230, 74],
      },
      {
        from: "lru",
        to: "batcher",
        label: "Unique",
        path: "M 392 116 V 146",
        labelPos: [418, 131],
      },
      {
        from: "batcher",
        to: "pg",
        label: "Flush",
        path: "M 526 174 H 544 Q 552 174 552 166 V 95 Q 552 87 560 87 H 582",
        labelPos: [552, 74],
      },
      {
        from: "pg",
        to: "prom",
        label: "Commit",
        dashed: true,
        path: "M 666 116 V 146",
        labelPos: [692, 131],
      },
    ],
    legend: [
      { label: "Micro-Batch & Commit", color: "#3b82f6" },
      { label: "Schema Guard + DLQ", color: "#f59e0b" },
      { label: "Partitioned PG16", color: "#8b5cf6" },
    ],
  },
  "clipsense-ai": {
    zones: [
      { label: "CLIENT EDGE", x: 14, y: 18, w: 162, h: 210 },
      { label: "CONCURRENCY RUNTIME (<80MB)", x: 204, y: 18, w: 348, h: 210 },
      { label: "VECTOR & LLM PLANE", x: 580, y: 18, w: 186, h: 210 },
    ],
    nodes: [
      {
        id: "react",
        label: "React + TS SPA",
        sublabel: "Synced Timestamp Player",
        x: 26,
        y: 58,
        w: 138,
        h: 58,
        tone: "edge",
      },
      {
        id: "jwt",
        label: "Dual-Token JWT",
        sublabel: "Auth & Session Guard",
        x: 26,
        y: 146,
        w: 138,
        h: 56,
        tone: "security",
      },
      {
        id: "fastapi",
        label: "FastAPI + Pool",
        sublabel: "35+ Playlist Threads",
        x: 218,
        y: 58,
        w: 136,
        h: 58,
        tone: "default",
      },
      {
        id: "rerank",
        label: "Cross-Encoder",
        sublabel: "Stage-2 Rerank (<0.3s)",
        x: 398,
        y: 58,
        w: 140,
        h: 58,
        tone: "focal",
      },
      {
        id: "mongo",
        label: "MongoDB Atlas",
        sublabel: "Transcript Chunks",
        x: 300,
        y: 146,
        w: 162,
        h: 56,
        tone: "data",
      },
      {
        id: "qdrant",
        label: "Qdrant Vector DB",
        sublabel: "Stage-1 Dense Recall",
        x: 594,
        y: 58,
        w: 158,
        h: 58,
        tone: "data",
      },
      {
        id: "llm",
        label: "LLM Synthesizer",
        sublabel: "Cited Video Answers",
        x: 594,
        y: 146,
        w: 158,
        h: 56,
        tone: "focal",
      },
    ],
    edges: [
      {
        from: "react",
        to: "fastapi",
        label: "/query",
        path: "M 164 87 H 218",
        labelPos: [191, 74],
      },
      {
        from: "jwt",
        to: "fastapi",
        label: "JWT",
        dashed: true,
        path: "M 164 174 H 188 Q 196 174 196 166 V 104 Q 196 96 204 96 H 218",
        labelPos: [196, 134],
      },
      {
        from: "fastapi",
        to: "rerank",
        label: "Pool",
        path: "M 354 87 H 398",
        labelPos: [376, 74],
      },
      {
        from: "rerank",
        to: "qdrant",
        label: "Top-K",
        path: "M 538 87 H 594",
        labelPos: [566, 74],
      },
      {
        from: "fastapi",
        to: "mongo",
        label: "Chunks",
        dashed: true,
        path: "M 286 116 V 166 Q 286 174 294 174 H 300",
      },
      {
        from: "rerank",
        to: "llm",
        label: "Reranked",
        path: "M 468 116 V 166 Q 468 174 476 174 H 594",
        labelPos: [528, 162],
      },
    ],
    legend: [
      { label: "Focal Compute", color: "#3b82f6" },
      { label: "Data / Vector Store", color: "#8b5cf6" },
      { label: "Client / Auth", color: "#06b6d4" },
    ],
  },
  "mini-db-storage-engine": {
    zones: [
      { label: "CLIENT API", x: 16, y: 18, w: 164, h: 210 },
      { label: "MEMORY & INDEX ENGINE", x: 204, y: 18, w: 344, h: 210 },
      { label: "DURABILITY & DISK I/O", x: 572, y: 18, w: 192, h: 210 },
    ],
    nodes: [
      {
        id: "api",
        label: "C++ KV Engine API",
        sublabel: "Get / Put / RangeScan",
        x: 30,
        y: 88,
        w: 136,
        h: 64,
        tone: "edge",
      },
      {
        id: "btree",
        label: "B+Tree Index",
        sublabel: "O(log n) Linked Leaves",
        x: 220,
        y: 58,
        w: 150,
        h: 60,
        tone: "focal",
      },
      {
        id: "pool",
        label: "Buffer Pool Mgr",
        sublabel: "LRU Cache · Pin/Unpin",
        x: 390,
        y: 58,
        w: 142,
        h: 60,
        tone: "default",
      },
      {
        id: "codec",
        label: "Slotted Page Codec",
        sublabel: "Fixed 4KB Frame Layout",
        x: 295,
        y: 148,
        w: 170,
        h: 56,
        tone: "default",
      },
      {
        id: "wal",
        label: "Write-Ahead Log",
        sublabel: "Flush LSN Before Page",
        x: 588,
        y: 58,
        w: 160,
        h: 60,
        tone: "security",
      },
      {
        id: "disk",
        label: "Disk Page Store",
        sublabel: "fsync ACID Recovery",
        x: 588,
        y: 148,
        w: 160,
        h: 56,
        tone: "data",
      },
    ],
    edges: [
      {
        from: "api",
        to: "btree",
        label: "Key Op",
        path: "M 166 112 H 190 Q 198 112 198 104 V 96 Q 198 88 206 88 H 220",
        labelPos: [193, 78],
      },
      {
        from: "btree",
        to: "pool",
        label: "Fetch",
        path: "M 370 88 H 390",
        labelPos: [380, 77],
      },
      {
        from: "pool",
        to: "wal",
        label: "LSN First",
        path: "M 532 88 H 588",
        labelPos: [560, 77],
      },
      {
        from: "pool",
        to: "codec",
        label: "Serialize",
        dashed: true,
        path: "M 461 118 V 136 Q 461 144 453 144 H 380 V 148",
      },
      {
        from: "wal",
        to: "disk",
        label: "Replay",
        dashed: true,
        path: "M 668 118 V 148",
        labelPos: [692, 134],
      },
      {
        from: "codec",
        to: "disk",
        label: "4KB I/O",
        path: "M 465 176 H 588",
        labelPos: [526, 166],
      },
    ],
    legend: [
      { label: "B+Tree Focal Core", color: "#3b82f6" },
      { label: "WAL Atomicity", color: "#f59e0b" },
      { label: "Disk Persistence", color: "#8b5cf6" },
    ],
  },
  "gpt2-from-scratch": {
    zones: [
      { label: "TOKENIZATION", x: 16, y: 18, w: 162, h: 210 },
      { label: "DECODER BLOCKS (×12 / ×24 PARITY)", x: 198, y: 18, w: 368, h: 210 },
      { label: "SFT & INFERENCE", x: 586, y: 18, w: 178, h: 210 },
    ],
    nodes: [
      {
        id: "bpe",
        label: "BPE Tokenizer",
        sublabel: "Tok + Pos Emb (B×T×768)",
        x: 28,
        y: 88,
        w: 138,
        h: 64,
        tone: "edge",
      },
      {
        id: "ln",
        label: "Pre-LayerNorm",
        sublabel: "Residual Norm Stability",
        x: 214,
        y: 88,
        w: 112,
        h: 64,
        tone: "default",
      },
      {
        id: "mha",
        label: "Causal MHA",
        sublabel: "Masked Q·K^T / √d",
        x: 340,
        y: 88,
        w: 106,
        h: 64,
        tone: "focal",
      },
      {
        id: "mlp",
        label: "GELU MLP",
        sublabel: "768 → 3072 → 768",
        x: 460,
        y: 88,
        w: 94,
        h: 64,
        tone: "data",
      },
      {
        id: "weights",
        label: "OpenAI Weights",
        sublabel: "124M / 355M Parity Map",
        x: 316,
        y: 168,
        w: 158,
        h: 48,
        tone: "security",
      },
      {
        id: "sft",
        label: "Alpaca SFT Head",
        sublabel: "95.67% Cls Accuracy",
        x: 600,
        y: 58,
        w: 150,
        h: 58,
        tone: "focal",
      },
      {
        id: "flask",
        label: "Flask Inference UI",
        sublabel: "Top-k & Temperature",
        x: 600,
        y: 146,
        w: 150,
        h: 58,
        tone: "edge",
      },
    ],
    edges: [
      {
        from: "bpe",
        to: "ln",
        path: "M 166 120 H 214",
        label: "Emb",
        labelPos: [190, 110],
      },
      {
        from: "ln",
        to: "mha",
        path: "M 326 120 H 340",
      },
      {
        from: "mha",
        to: "mlp",
        path: "M 446 120 H 460",
      },
      {
        from: "ln",
        to: "mlp",
        label: "+ Residual Skip",
        dashed: true,
        path: "M 270 88 V 62 Q 270 54 278 54 H 498 Q 506 54 506 62 V 88",
        labelPos: [388, 46],
      },
      {
        from: "weights",
        to: "mha",
        dashed: true,
        path: "M 393 168 V 152",
      },
      {
        from: "mlp",
        to: "sft",
        label: "Logits",
        path: "M 554 108 H 572 Q 580 108 580 100 V 95 Q 580 87 588 87 H 600",
        labelPos: [576, 76],
      },
      {
        from: "sft",
        to: "flask",
        path: "M 675 116 V 146",
        label: "Serve",
        labelPos: [697, 132],
      },
    ],
    legend: [
      { label: "Attention & SFT", color: "#3b82f6" },
      { label: "FFN / Weight Map", color: "#f59e0b" },
      { label: "Residual Skip Path", color: "#64748b" },
    ],
  },
  "object-detection-app": {
    zones: [
      { label: "MOBILE SENSOR", x: 16, y: 18, w: 204, h: 210 },
      { label: "ON-DEVICE TFLITE ENGINE", x: 244, y: 18, w: 244, h: 210 },
      { label: "REAL-TIME OVERLAY", x: 512, y: 18, w: 252, h: 210 },
    ],
    nodes: [
      {
        id: "cam",
        label: "Flutter Camera",
        sublabel: "YUV420 Live Stream",
        x: 34,
        y: 58,
        w: 168,
        h: 58,
        tone: "edge",
      },
      {
        id: "prep",
        label: "Tensor Preprocess",
        sublabel: "300×300 RGB Normalize",
        x: 34,
        y: 146,
        w: 168,
        h: 58,
        tone: "default",
      },
      {
        id: "ssd",
        label: "SSD MobileNet INT8",
        sublabel: "Quantized TFLite · 93% Acc",
        x: 266,
        y: 88,
        w: 200,
        h: 72,
        tone: "focal",
      },
      {
        id: "thresh",
        label: "Score > 0.6 NMS",
        sublabel: "Class Confidence Gate",
        x: 534,
        y: 58,
        w: 208,
        h: 58,
        tone: "security",
      },
      {
        id: "bbox",
        label: "Bounding Box Canvas",
        sublabel: "MSCOCO Labels · 100% Offline",
        x: 534,
        y: 146,
        w: 208,
        h: 58,
        tone: "data",
      },
    ],
    edges: [
      {
        from: "cam",
        to: "prep",
        label: "30 FPS",
        path: "M 118 116 V 146",
        labelPos: [142, 132],
      },
      {
        from: "prep",
        to: "ssd",
        label: "Tensor",
        path: "M 202 175 H 228 Q 236 175 236 167 V 132 Q 236 124 244 124 H 266",
        labelPos: [232, 114],
      },
      {
        from: "ssd",
        to: "thresh",
        label: "Detections",
        path: "M 466 124 H 494 Q 502 124 502 116 V 95 Q 502 87 510 87 H 534",
        labelPos: [500, 74],
      },
      {
        from: "thresh",
        to: "bbox",
        label: "Render",
        path: "M 638 116 V 146",
        labelPos: [662, 132],
      },
    ],
    legend: [
      { label: "Quantized TFLite Core", color: "#3b82f6" },
      { label: "Confidence Gate", color: "#f59e0b" },
      { label: "Zero-Cloud UI Overlay", color: "#8b5cf6" },
    ],
  },
  "vaatika-zone": {
    zones: [
      { label: "STOREFRONT CLIENT", x: 16, y: 18, w: 196, h: 210 },
      { label: "DOCKERIZED EXPRESS API", x: 236, y: 18, w: 280, h: 210 },
      { label: "INDEXED PERSISTENCE", x: 540, y: 18, w: 224, h: 210 },
    ],
    nodes: [
      {
        id: "react",
        label: "React + Tailwind",
        sublabel: "Catalog, Cart & Checkout",
        x: 34,
        y: 88,
        w: 160,
        h: 64,
        tone: "edge",
      },
      {
        id: "express",
        label: "Node + Express API",
        sublabel: "Auth & Catalog Routes",
        x: 256,
        y: 58,
        w: 240,
        h: 58,
        tone: "focal",
      },
      {
        id: "docker",
        label: "Docker Runtime",
        sublabel: "Containerized SDLC Env",
        x: 256,
        y: 146,
        w: 240,
        h: 58,
        tone: "default",
      },
      {
        id: "mongo",
        label: "MongoDB Cluster",
        sublabel: "Compound Indexing (-20%)",
        x: 562,
        y: 88,
        w: 180,
        h: 64,
        tone: "data",
      },
    ],
    edges: [
      {
        from: "react",
        to: "express",
        label: "REST JSON",
        path: "M 194 120 H 222 Q 230 120 230 112 V 95 Q 230 87 238 87 H 256",
        labelPos: [222, 74],
      },
      {
        from: "express",
        to: "mongo",
        label: "-20% Query",
        path: "M 496 87 H 524 Q 532 87 532 95 V 112 Q 532 120 540 120 H 562",
        labelPos: [534, 74],
      },
      {
        from: "docker",
        to: "express",
        label: "Orchestrates",
        dashed: true,
        path: "M 376 146 V 116",
        labelPos: [414, 132],
      },
    ],
    legend: [
      { label: "Express Service", color: "#3b82f6" },
      { label: "Compound Indexed DB", color: "#8b5cf6" },
      { label: "React Client", color: "#06b6d4" },
    ],
  },
};

function getNodeStyles(tone: ArchNode["tone"]) {
  switch (tone) {
    case "focal":
      return "fill-blue-500/12 stroke-blue-500 text-blue-700 dark:text-blue-300";
    case "data":
      return "fill-violet-500/10 stroke-violet-500 text-violet-700 dark:text-violet-300";
    case "security":
      return "fill-amber-500/10 stroke-amber-500 text-amber-700 dark:text-amber-300";
    case "edge":
      return "fill-cyan-500/10 stroke-cyan-500 text-cyan-700 dark:text-cyan-300";
    default:
      return "fill-[var(--surface-card)] stroke-[var(--border-strong)] text-[var(--ink-primary)]";
  }
}

export function ProjectArchitectureDiagram({
  projectId,
  title,
}: {
  projectId: string;
  title: string;
}) {
  const spec = useMemo(() => DIAGRAMS[projectId], [projectId]);
  if (!spec) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface-card)]/70 px-3.5 py-2">
        <span className="font-mono text-[11px] font-semibold text-[var(--ink-secondary)]">
          {title} — Interactive Pipeline Topology
        </span>
        <div className="flex flex-wrap items-center gap-3">
          {spec.legend.map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--ink-muted)]"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 780 245"
        role="img"
        aria-label={`${title} architecture diagram`}
        className="w-full h-auto block"
      >
        <defs>
          <pattern
            id={`grid-${projectId}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
          <marker
            id={`arrow-${projectId}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#3b82f6" />
          </marker>
        </defs>

        {/* Subtle Architectural Grid */}
        <rect
          width="780"
          height="245"
          fill={`url(#grid-${projectId})`}
          className="text-[var(--ink-primary)]"
        />

        {/* Layer 1: Zone Bounding Boxes */}
        {spec.zones.map((z) => (
          <g key={z.label}>
            <rect
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              rx={10}
              fill="currentColor"
              fillOpacity="0.015"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeDasharray="4 3"
              strokeWidth="1.2"
              className="text-[var(--ink-primary)]"
            />
            <text
              x={z.x + 12}
              y={z.y + 18}
              fill="currentColor"
              fillOpacity="0.55"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono), monospace"
              letterSpacing="0.08em"
              className="text-[var(--ink-primary)]"
            >
              {z.label}
            </text>
          </g>
        ))}

        {/* Layer 2: Orthogonal Connectors with Animated Trace */}
        {spec.edges.map((edge, idx) => (
          <g key={idx}>
            <path
              d={edge.path}
              fill="none"
              stroke="#3b82f6"
              strokeOpacity={edge.dashed ? "0.55" : "0.85"}
              strokeWidth="1.6"
              strokeDasharray={edge.dashed ? "5 4" : undefined}
              markerEnd={`url(#arrow-${projectId})`}
              className={edge.dashed ? "animate-dash-flow" : undefined}
            />
            {edge.label && edge.labelPos && (
              <g>
                <rect
                  x={edge.labelPos[0] - Math.max(16, edge.label.length * 3 + 4)}
                  y={edge.labelPos[1] - 8}
                  width={Math.max(32, edge.label.length * 6 + 8)}
                  height="13"
                  rx="4"
                  className="fill-[var(--surface-card)] stroke-[var(--border-subtle)]"
                  strokeWidth="0.8"
                />
                <text
                  x={edge.labelPos[0]}
                  y={edge.labelPos[1] + 1.5}
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="600"
                  fontFamily="var(--font-mono), monospace"
                  className="fill-[var(--ink-secondary)]"
                >
                  {edge.label}
                </text>
              </g>
            )}
          </g>
        ))}

        {/* Layer 3: Nodes */}
        {spec.nodes.map((node) => (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx={8}
              strokeWidth="1.6"
              className={getNodeStyles(node.tone)}
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + (node.h > 52 ? 25 : 21)}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="var(--font-display), sans-serif"
              className="fill-[var(--ink-primary)]"
            >
              {node.label}
            </text>
            <text
              x={node.x + node.w / 2}
              y={node.y + (node.h > 52 ? 42 : 36)}
              textAnchor="middle"
              fontSize="9"
              fontFamily="var(--font-mono), monospace"
              className="fill-[var(--ink-muted)]"
            >
              {node.sublabel}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
