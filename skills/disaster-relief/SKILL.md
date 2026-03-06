---
name: disaster-relief-coordinator
description: Analyzes disaster JSON and coordinates x402 donations to relief wallets.
user-invocable: true
metadata: { 'openclaw': { 'emoji': '🚨', 'primaryEnv': 'XCLAW02_PRIVATE_KEY' } }
---

# Disaster Relief Coordinator

This skill allows the agent to manage emergency response by reading a local `data.json` file and facilitating donations via the x402 protocol.

## When to use

- When a user asks "Which disaster is most urgent?"
- When a user says "I want to donate [amount] to [disaster name]."
- When the user wants to see a summary of active relief wallets.

## Instructions

1. **Read Data**: Always check the local `data.json` for the 5 disasters.
2. **Prioritize**: If asked for urgency, look for "Critical" severity first.
3. **Donate**: When a donation is requested:
   - Identify the `wallet` address for that specific disaster from the local file.
   - Use the `xclaw02 pay` command.
   - **Mandatory**: Confirm the specific amount and target wallet with the user before executing.

## Example Commands

- `xclaw02 probe <url>`: Check if a relief endpoint requires a specific x402 payment.
- `xclaw02 pay <url> --max-amount <amount>`: Execute the donation.
