/* Proteções comuns a todas as páginas: anti-clickjacking, registo de violações da CSP e bloqueio opcional por PIN. */
(function () {
  "use strict";
  // 1) Não deixar a app ser aberta dentro de outra página (clickjacking)
  try { if (window.top !== window.self) { document.documentElement.style.display = "none"; window.top.location = window.self.location; } }
  catch (e) { document.documentElement.style.display = "none"; }

  // 2) Guardar (só nesta sessão) as violações da política de segurança, para a página de verificação as mostrar
  document.addEventListener("securitypolicyviolation", function (e) {
    try {
      var a = JSON.parse(sessionStorage.getItem("csp-violations") || "[]");
      a.push({ d: e.violatedDirective, u: String(e.blockedURI).slice(0, 80), t: Date.now() });
      sessionStorage.setItem("csp-violations", JSON.stringify(a.slice(-30)));
    } catch (x) {}
  });

  // 2b) Modo offline: regista o service worker em todas as páginas (só em HTTPS ou localhost)
  try { if ("serviceWorker" in navigator && /^https:|^http:\/\/localhost/.test(location.href)) navigator.serviceWorker.register("sw.js").catch(function () {}); } catch (e) {}

  // 3) Bloqueio opcional por PIN (PBKDF2-SHA256, 150 000 iterações, sal aleatório, atraso crescente após 5 falhas)
  var K = "pin-lock", te = new TextEncoder();
  function b64(u) { var s = ""; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
  function ub(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function derive(pin, salt, it) {
    return crypto.subtle.importKey("raw", te.encode(pin), "PBKDF2", false, ["deriveBits"])
      .then(function (k) { return crypto.subtle.deriveBits({ name: "PBKDF2", salt: salt, iterations: it, hash: "SHA-256" }, k, 256); })
      .then(function (b) { return b64(new Uint8Array(b)); });
  }
  function eq(a, b) { if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

  window.RD_PIN = {
    ok: !!(window.crypto && crypto.subtle),
    has: function () { try { return !!JSON.parse(localStorage.getItem(K) || "null"); } catch (e) { return false; } },
    set: function (pin) {
      var salt = crypto.getRandomValues(new Uint8Array(16)), it = 150000;
      return derive(pin, salt, it).then(function (h) {
        localStorage.setItem(K, JSON.stringify({ s: b64(salt), h: h, i: it }));
        sessionStorage.setItem("desbloqueado", "1");
      });
    },
    clear: function () { localStorage.removeItem(K); localStorage.removeItem("pin-try"); }
  };

  var cfg = null;
  try { cfg = JSON.parse(localStorage.getItem(K) || "null"); } catch (e) {}
  if (!cfg || typeof cfg.h !== "string" || typeof cfg.s !== "string" || !window.RD_PIN.ok || sessionStorage.getItem("desbloqueado") === "1") return;

  var de = document.documentElement;
  de.style.visibility = "hidden";

  function build() {
    var o = document.createElement("div");
    o.style.cssText = "position:fixed;inset:0;z-index:99999;visibility:visible;background:#0d2159;color:#f4efe0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;font:600 18px system-ui,sans-serif";
    var ic = document.createElement("div"); ic.style.fontSize = "64px"; ic.textContent = "🔒";
    var tt = document.createElement("div"); tt.style.cssText = "font:800 30px system-ui,sans-serif"; tt.textContent = "Roleta do Destino";
    var inp = document.createElement("input");
    inp.type = "password"; inp.inputMode = "numeric"; inp.maxLength = 12; inp.autocomplete = "off"; inp.placeholder = "PIN";
    inp.style.cssText = "font-size:24px;text-align:center;padding:12px;border-radius:12px;border:2px solid #b9c6ee;background:rgba(0,0,0,.35);color:#f4efe0;width:200px";
    var msg = document.createElement("div"); msg.style.cssText = "color:#ffc400;min-height:24px;font-size:16px";
    var bt = document.createElement("button"); bt.textContent = "Desbloquear";
    bt.style.cssText = "font:700 18px system-ui,sans-serif;padding:12px 28px;border-radius:12px;border:0;background:#ffc400;color:#0c1a45;cursor:pointer";
    o.append(ic, tt, inp, bt, msg); document.body.appendChild(o); inp.focus();
    function go() {
      var t = {}; try { t = JSON.parse(localStorage.getItem("pin-try") || "{}") || {}; } catch (e) {}
      if (t.until && Date.now() < t.until) { msg.textContent = "Demasiadas tentativas. Espera " + Math.ceil((t.until - Date.now()) / 1000) + " s."; return; }
      derive(inp.value, ub(cfg.s), cfg.i).then(function (h) {
        if (eq(h, cfg.h)) {
          localStorage.removeItem("pin-try"); sessionStorage.setItem("desbloqueado", "1"); o.remove(); de.style.visibility = "";
        } else {
          t.n = (t.n || 0) + 1;
          if (t.n >= 5) t.until = Date.now() + 30000 * Math.pow(2, Math.min(t.n - 5, 6));
          try { localStorage.setItem("pin-try", JSON.stringify(t)); } catch (e) {}
          msg.textContent = t.n >= 5 ? "Demasiadas tentativas. Aguarda um pouco." : "PIN errado."; inp.value = "";
        }
      }).catch(function () { msg.textContent = "Não foi possível verificar o PIN."; });
    }
    bt.onclick = go; inp.onkeydown = function (e) { if (e.key === "Enter") go(); };
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
