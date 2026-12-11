# Batch 0.1 — acceptance evidence

Generated: 2026-12-11T09:09:03.283Z
Node: v20.20.2 · platform: linux x64
Harness HOME: <tmp-home> (throwaway directory, deleted after the run)

## Checks

```
PASS  lock dir exists with mode 0700
PASS  lock file exists with mode 0600
PASS  lock shape is valid (v/host/port/socket/pid)
PASS  lock mode is world/group inaccessible
PASS  no token is written to the lock file
PASS  the socket exists and is owner-only
PASS  a world-readable path is refused, not warned about
PASS  an owner-only path is accepted
PASS  a missing path is a clear error
PASS  handshake ok
PASS  handshake reports the real bridge pid
PASS  the handshake carried no credential
PASS  client state is "connected"
PASS  a second socket client attaches with no credential
PASS  non-attach first frame rejected with 4001
PASS  unimplemented op answers ENOTIMPL
PASS  lock file removed on SIGTERM
PASS  socket removed on SIGTERM
```

Result: 18/18 passed.

## Extension-side log (the exact lines the "AI Bridge" Output channel shows)

```
INFO  lock file read: <tmp-home>/.ai-bridge/lock.json (mode 0600) pid=11280 port=47801
INFO  dialling <tmp-home>/.ai-bridge/bridge.sock
INFO  socket open — sending { op: "attach" }
INFO  handshake OK — pid=11280 v0.1.0 protocol=v1 token= caps=[attach,recycle,navigate,send,observe,health,ctl.*]
INFO  socket closed (code=1000 reason=client-close)
```

## Bridge-side log (piped into the same Output channel)

```
2026-12-11T09:09:03.192Z INFO  [bridge] AI Bridge starting {"version":"0.1.0","node":"v20.20.2","pid":11280,"home":"<tmp-home>"}
2026-12-11T09:09:03.193Z DEBUG [bridge] no usable existing lock {"reason":"no lock file at <tmp-home>/.ai-bridge/lock.json"}
2026-12-11T09:09:03.197Z INFO  [bridge] listening on <tmp-home>/.ai-bridge/bridge.sock {"protocol":1,"maxPayload":8388608}
2026-12-11T09:09:03.237Z INFO  [bridge] lock file written {"path":"<tmp-home>/.ai-bridge/lock.json","mode":"0600","port":47801}
2026-12-11T09:09:03.237Z INFO  [bridge] bridge ready {"address":"ws://127.0.0.1:47801","hint":"waiting for { op: \"attach\" }"}
2026-12-11T09:09:03.237Z INFO  [bridge:watchdog] watchdog armed {"warn":"80%","block":"100%"}
2026-12-11T09:09:03.238Z INFO  [bridge:ram] RAM monitor started {"pollMs":3000,"capMB":500}
AI_BRIDGE_READY {"port":47801,"pid":11280,"lock":"<tmp-home>/.ai-bridge/lock.json"}
2026-12-11T09:09:03.266Z INFO  [bridge] client connected undefined:undefined {"clients":1}
2026-12-11T09:09:03.269Z INFO  [bridge] handshake OK — socket peer {"remote":"undefined:undefined","pid":11280,"protocol":1,"fingerprint":""}
2026-12-11T09:09:03.271Z INFO  [bridge] client connected undefined:undefined {"clients":2}
2026-12-11T09:09:03.272Z INFO  [bridge] handshake OK — socket peer {"remote":"undefined:undefined","pid":11280,"protocol":1,"fingerprint":""}
2026-12-11T09:09:03.276Z INFO  [bridge] client connected undefined:undefined {"clients":3}
2026-12-11T09:09:03.276Z INFO  [bridge] client disconnected undefined:undefined {"code":1000,"reason":"client-close","requests":1,"clients":2}
2026-12-11T09:09:03.276Z WARN  [bridge] rejected client: EAUTH: attach required first {"code":4001,"reason":"not-authed"}
2026-12-11T09:09:03.277Z INFO  [bridge] client disconnected undefined:undefined {"code":4001,"reason":"not-authed","requests":1,"clients":1}
2026-12-11T09:09:03.279Z INFO  [bridge] shutting down (SIGTERM)
2026-12-11T09:09:03.280Z INFO  [bridge] client disconnected undefined:undefined {"code":1000,"reason":"client-close","requests":2,"clients":0}
2026-12-11T09:09:03.280Z INFO  [bridge] server closed
2026-12-11T09:09:03.280Z INFO  [bridge] lock file removed
2026-12-11T09:09:03.280Z INFO  [bridge] socket removed
```

## Lock file as written on disk

```json
{
  "v": 1,
  "host": "127.0.0.1",
  "port": 47801,
  "socket": "<tmp-home>/.ai-bridge/bridge.sock",
  "pid": 11280,
  "startedAt": 1796980143193,
  "version": "0.1.0",
  "protocol": 1,
  "token": "none — the socket is the authorisation (9.5)"
}
```

Modes: dir 0700 · file 0600
