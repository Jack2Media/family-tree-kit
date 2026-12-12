// Claude's research tabs in the person's REAL Chrome, found by process id (9 Dec 2026).
// Why: other sessions start headless Chrome copies (e.g. --headless=new --remote-debugging-port=...), and while one runs,
// AppleScript's `tell application "Google Chrome"` talks to the copy ("Application isn't running", or a different window
// list), so helpers thought Claude's work window had vanished. Application(<pid>) always reaches the real one.
// Same rules as before: tabs live in Claude's minimised "Claude work window"; pages load by JavaScript (location.href) so the
// window stays minimised (setting a tab's URL un-minimises it); never activate Chrome, never touch the person's windows.
// Usage (normally through chrome_tab.applescript, which passes its arguments here):
//   osascript -l JavaScript chrome_tab_pid.js open <url>          -> new tab in the work window, prints its id
//   osascript -l JavaScript chrome_tab_pid.js nav <tabid> <url>    -> loads a url quietly
//   osascript -l JavaScript chrome_tab_pid.js run <tabid> <jsfile> -> runs the JS file in that tab, prints the result
//   osascript -l JavaScript chrome_tab_pid.js loading <tabid>      -> true / false
//   osascript -l JavaScript chrome_tab_pid.js close <tabid>
//   osascript -l JavaScript chrome_tab_pid.js list
ObjC.import('Foundation');
var MARK = 'claude-work-window';
var PLACEHOLDER = 'data:text/html,<title>Claude work window</title><p>claude-work-window: Claude\'s research tabs live here. Leave it minimised.</p>';

function readFile(p) { return ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(p, $.NSUTF8StringEncoding, null)); }

function realChrome() {
  var sa = Application.currentApplication(); sa.includeStandardAdditions = true;
  var out = sa.doShellScript("ps -axo pid=,command= | grep '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' | grep -v -e '--headless' -e 'grep' -e 'Helper' | awk '{print $1}'");
  var pids = out.split(/\s+/).filter(Boolean);
  if (pids.length !== 1) throw new Error('expected one real Chrome process, found ' + pids.length + ': ' + pids.join(','));
  return Application(Number(pids[0]));
}

function findTab(c, id) {
  var ws = c.windows();
  for (var i = 0; i < ws.length; i++) { var ts = ws[i].tabs(); for (var j = 0; j < ts.length; j++) if (String(ts[j].id()) === String(id)) return ts[j]; }
  return null;
}

function workWindow(c) {
  var ws = c.windows();
  for (var i = 0; i < ws.length; i++) {
    var ts = ws[i].tabs();
    for (var j = 0; j < ts.length; j++) if (String(ts[j].url()).indexOf(MARK) >= 0) return ws[i];
  }
  return null;
}

function reMinimise(c) {
  var w = workWindow(c);
  if (w) { try { if (!w.minimized()) w.minimized = true; } catch (e) {} }
}

function run(argv) {
  var c = realChrome();
  var cmd = argv[0];
  if (cmd === 'list') {
    var out = [];
    c.windows().forEach(function (w) {
      out.push('window ' + w.id() + ' minimised=' + w.minimized());
      w.tabs().forEach(function (t) { out.push('   ' + t.id() + '  ' + String(t.url()).slice(0, 110)); });
    });
    return out.join('\n');
  }
  if (cmd === 'open') {
    var w = workWindow(c);
    if (!w) {
      w = c.Window().make();
      w.tabs[0].url = PLACEHOLDER;
      try { w.minimized = true; } catch (e) {}
    }
    var t = c.Tab({ url: argv[1] });
    w.tabs.push(t);
    try { w.minimized = true; } catch (e) {}
    var ts = w.tabs();
    return String(ts[ts.length - 1].id());
  }
  var tab = findTab(c, argv[1]);
  if (!tab) return 'no tab ' + argv[1];
  if (cmd === 'nav') {
    var u = argv[2], r = null;
    try { r = c.execute(tab, { javascript: 'location.href = ' + JSON.stringify(u) + "; 'ok'" }); } catch (e) { r = null; }
    if (r !== 'ok') { tab.url = u; reMinimise(c); }
    return 'ok';
  }
  if (cmd === 'run') { var x = c.execute(tab, { javascript: readFile(argv[2]) }); return x === undefined || x === null ? '' : String(x); }
  if (cmd === 'loading') return String(tab.loading());
  if (cmd === 'close') { tab.close(); return 'closed'; }
  return 'unknown command ' + cmd;
}
