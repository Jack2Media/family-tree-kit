-- Gives each research agent its own Chrome tab, addressed by tab id, in Claude's minimised "Claude work window".
-- 9 Dec 2026: this is now a thin wrapper round chrome_tab_pid.js, which finds the person's REAL Chrome by process id. While another
-- session runs a headless Chrome copy, `tell application "Google Chrome"` reaches the copy instead, and helpers thought the
-- work window had vanished. The JS file also keeps the earlier fixes: pages load by JavaScript so the window stays minimised,
-- the window stays out of full screen, Chrome is never activated and the person's windows are never touched.
-- Usage (unchanged):
--   osascript chrome_tab.applescript open <url>            -> prints the new tab's id
--   osascript chrome_tab.applescript nav <tabid> <url>      -> loads a url in that tab
--   osascript chrome_tab.applescript run <tabid> <jsfile>   -> runs the JS file in that tab and prints the result
--   osascript chrome_tab.applescript loading <tabid>        -> true / false
--   osascript chrome_tab.applescript close <tabid>
--   osascript chrome_tab.applescript list
-- Needs Chrome: View > Developer > Allow JavaScript from Apple Events.
on run argv
	set here to POSIX path of ((path to me as text) & "::")
	set cmd to "osascript -l JavaScript " & quoted form of (here & "chrome_tab_pid.js")
	repeat with a in argv
		set cmd to cmd & " " & quoted form of (a as text)
	end repeat
	return do shell script cmd without altering line endings
end run
