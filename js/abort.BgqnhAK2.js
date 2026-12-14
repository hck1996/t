function t(r){if(!r?.aborted)return;if(r.reason instanceof Error)throw r.reason;const o=new Error("Tool execution stopped");throw o.name="AbortError",o}export{t};
