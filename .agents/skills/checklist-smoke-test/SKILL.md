---
name: checklist-smoke-test
description: Checks the activity checklist after a local frontend or API change using synthetic items. Use to verify one of the four course checkpoints on loopback.
---

# Checklist smoke test

1. Use the README and docs/checkpoints.md to identify the selected checkpoint and its expected result. Use its printed loopback URL and an isolated browser profile. Start the listed local command if needed and use the server you started for any restart check.
2. Add a synthetic item such as `Prepare 10 name tags`. Verify the new item is unfinished. Try a title of spaces and then a title containing `<b>Poster</b>`. Check that the empty title is rejected and the markup displays as plain text.
3. Toggle the valid item on, reload, toggle it off and reload again. Verify its state after both reloads. At a narrow viewport, use Tab and the keyboard to add and toggle an item. Check the list and form for clipping.
4. For an API checkpoint, inspect `GET /api/items` in Network. Send a malformed JSON object to the same loopback API and confirm a `400` with the count unchanged. Exercise the error state by blocking just that API request in the isolated browser and then retrying after unblocking it.
5. Check the storage boundary. Another browser profile starts empty in the browser-only checkpoint. The mock API is shared until the server restarts. The Local D1 and Hosted rehearsal checkpoints have separate databases and retain their respective items after restarting the server.
6. Report the checkpoint, URL, expected result and observed result. Mark any check you could not run as skipped. Keep all calls on loopback and stop after reporting. Leave remote accounts, deployments and app source unchanged.
