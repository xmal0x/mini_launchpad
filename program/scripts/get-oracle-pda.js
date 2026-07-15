#!/usr/bin/env node

import { PublicKey } from "@solana/web3.js";

const ORACLE_PROGRAM_ID = new PublicKey(
  "9yDqzwz6JMQ7Ny2DfQnjcf9nyAvtVo7bwtTmgkriymWD"
);

const [oraclePda] = PublicKey.findProgramAddressSync(
  [Buffer.from("oracle_state")],
  ORACLE_PROGRAM_ID
);

console.log("ORACLE_STATE_PUBKEY=" + oraclePda.toBase58());
