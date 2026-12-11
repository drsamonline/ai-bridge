# Batch 1.1 — ChatGPT adapter acceptance evidence

Generated: 2026-12-11T09:09:25.997Z
Node v20.20.2 · fixture http://127.0.0.1:<port>/chatgpt.html

The adapter runs unmodified through real CDP; only the page is a fixture that
reproduces ChatGPT's DOM contract. **Live-account selector verification is still
outstanding** — see the README section "Selectors need one live run".

## Checks

```
PASS  prompt returns the assistant text
PASS  answer streamed rather than arriving at once
PASS  deltas grow monotonically
PASS  first token under 3 s (§NFR)
PASS  settled by the copy-button sentinel
PASS  stream.start and stream.end events emitted
PASS  turn counted against the recycle budget
PASS  health reports the adapter ready
PASS  composer resolved via primary selector
PASS  send resolved via primary selector
PASS  send falls back when the primary selector is missing
PASS  prompt still works through the fallback selector
PASS  composer falls back when #prompt-textarea is absent
PASS  settles without the copy sentinel (stop-gone)
PASS  text still captured without the sentinel
PASS  degrades to the debounce rule when nothing signals completion
PASS  partial text preserved in the degraded path
PASS  health detects the usage-cap banner
PASS  limit kind classified as quota
PASS  prompt refuses while limited (ELIMIT)
PASS  unknown adapter fails with ENOADAPTER
```

Result: 21/21 passed.

First token: 461 ms · total 2017 ms · deltas 48 · settled by sentinel

## Selector matches (default variant)

```
composer       primary       #prompt-textarea
send           primary       [data-testid="send-button"]
stop           none          
assistantTurn  primary       [data-message-author-role="assistant"]
markdown       primary       .markdown
copySentinel   primary       button[data-testid="copy-turn-action-button"]
streamingFlag  none          
limitBanner    none          
```

## Bridge log (tail)

```
2026-12-11T09:09:10.811Z INFO  [bridge] prompt settled {"adapterId":"chatgpt","firstTokenMs":461,"totalMs":2017,"settledBy":"sentinel","chars":126,"turns":1,"switched":"none"}
2026-12-11T09:09:12.135Z INFO  [bridge:cdp] tab closed {"id":"tab2","remaining":0}
2026-12-11T09:09:12.617Z INFO  [bridge:cdp] tab opened {"id":"tab3","url":"http://127.0.0.1:47805/chatgpt.html?variant=no-primary-send","tabs":1}
2026-12-11T09:09:14.774Z INFO  [bridge:adapters:chatgpt] chatgpt: send clicked {"via":"button[aria-label=\"Send prompt\"]"}
2026-12-11T09:09:14.782Z DEBUG [bridge:adapters:chatgpt:observe] observer installed
2026-12-11T09:09:16.786Z INFO  [bridge] prompt settled {"adapterId":"chatgpt","firstTokenMs":458,"totalMs":2010,"settledBy":"sentinel","chars":126,"turns":1,"switched":"none"}
2026-12-11T09:09:16.842Z INFO  [bridge:cdp] tab closed {"id":"tab3","remaining":0}
2026-12-11T09:09:16.963Z INFO  [bridge:cdp] tab opened {"id":"tab4","url":"http://127.0.0.1:47805/chatgpt.html?variant=no-composer-id","tabs":1}
2026-12-11T09:09:16.997Z INFO  [bridge:adapters:chatgpt] chatgpt: selector composer → fallback {"selector":"div.ProseMirror[contenteditable=\"true\"]"}
2026-12-11T09:09:18.998Z INFO  [bridge:cdp] tab closed {"id":"tab4","remaining":0}
2026-12-11T09:09:19.113Z INFO  [bridge:cdp] tab opened {"id":"tab5","url":"http://127.0.0.1:47805/chatgpt.html?variant=no-copy","tabs":1}
2026-12-11T09:09:19.142Z INFO  [bridge:adapters:chatgpt] chatgpt: selector composer → primary {"selector":"#prompt-textarea"}
2026-12-11T09:09:19.227Z INFO  [bridge:adapters:chatgpt] chatgpt: send clicked {"via":"[data-testid=\"send-button\"]"}
2026-12-11T09:09:19.234Z DEBUG [bridge:adapters:chatgpt:observe] observer installed
2026-12-11T09:09:21.500Z INFO  [bridge] prompt settled {"adapterId":"chatgpt","firstTokenMs":458,"totalMs":2272,"settledBy":"stop-gone","chars":126,"turns":1,"switched":"none"}
2026-12-11T09:09:21.580Z INFO  [bridge:cdp] tab closed {"id":"tab5","remaining":0}
2026-12-11T09:09:21.700Z INFO  [bridge:cdp] tab opened {"id":"tab6","url":"http://127.0.0.1:47805/chatgpt.html?variant=stuck","tabs":1}
2026-12-11T09:09:21.808Z INFO  [bridge:adapters:chatgpt] chatgpt: send clicked {"via":"[data-testid=\"send-button\"]"}
2026-12-11T09:09:21.814Z DEBUG [bridge:adapters:chatgpt:observe] observer installed
2026-12-11T09:09:24.087Z INFO  [bridge] prompt settled {"adapterId":"chatgpt","firstTokenMs":456,"totalMs":2276,"settledBy":"debounce","chars":126,"turns":1,"switched":"none"}
2026-12-11T09:09:24.167Z INFO  [bridge:cdp] tab closed {"id":"tab6","remaining":0}
2026-12-11T09:09:24.268Z INFO  [bridge:cdp] tab opened {"id":"tab7","url":"http://127.0.0.1:47805/chatgpt.html?variant=limit","tabs":1}
2026-12-11T09:09:24.305Z WARN  [bridge:adapters:chatgpt] chatgpt: limit banner detected (quota) {"selector":"[role=\"alert\"]","resetAt":1796980464305}
2026-12-11T09:09:24.313Z WARN  [bridge:adapters:chatgpt] chatgpt: limit banner detected (quota) {"selector":"[role=\"alert\"]","resetAt":1796980464313}
2026-12-11T09:09:25.930Z WARN  [bridge:adapters:chatgpt] chatgpt: limit banner detected (quota) {"selector":"[role=\"alert\"]","resetAt":1796980465930}
2026-12-11T09:09:25.937Z INFO  [bridge] adapter not ready — connecting {"adapterId":"chatgpt","url":"http://127.0.0.1:47805/chatgpt.html?variant=limit"}
2026-12-11T09:09:25.944Z WARN  [bridge:adapters:chatgpt] chatgpt: limit banner detected (quota) {"selector":"[role=\"alert\"]","resetAt":1796980465944}
2026-12-11T09:09:25.944Z WARN  [bridge] router: chatgpt limited (quota) — cooling until 2026-12-11T09:14:25.944Z
2026-12-11T09:09:25.944Z WARN  [bridge] op ctl.prompt failed: ELIMIT: chatgpt is quota (resets in 5 min) — failover lands in batch 5.1/6.1
2026-12-11T09:09:25.946Z WARN  [bridge] op ctl.prompt failed: ENOADAPTER: no adapter "nope" — known: chatgpt, claude, gemini
2026-12-11T09:09:25.948Z INFO  [bridge] shutting down (SIGTERM)
2026-12-11T09:09:25.950Z INFO  [bridge] client disconnected undefined:undefined {"code":1000,"reason":"client-close","requests":30,"clients":0}
2026-12-11T09:09:25.964Z INFO  [bridge:cdp] tab closed {"id":"tab7","remaining":0}
2026-12-11T09:09:25.965Z DEBUG [bridge] event tab.closed had no subscribers
2026-12-11T09:09:25.981Z DEBUG [bridge:cdp] CDP session closed by detach()
2026-12-11T09:09:25.986Z INFO  [bridge:cdp] detached {"closedTabs":1,"browserStillRunning":true}
2026-12-11T09:09:25.986Z DEBUG [bridge] event detached had no subscribers
2026-12-11T09:09:25.986Z INFO  [bridge] server closed
2026-12-11T09:09:25.987Z INFO  [bridge] lock file removed
2026-12-11T09:09:25.987Z INFO  [bridge] socket removed
```
