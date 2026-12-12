-- Runs a JavaScript file inside the user's signed-in GRO tab in Google Chrome (from the first tree built this way, 16 Nov 2026).
-- The user signs in to gro.gov.uk himself first. Never type his password.
-- Needs Chrome: View > Developer > Allow JavaScript from Apple Events.
-- Usage: osascript gro_run.applescript /full/path/to/script.js
-- The JS should use synchronous XHR to /gro/content/certificates/indexes_search.asp and return a JSON string
-- (see gro_search_template.js).
on run argv
	set jsPath to item 1 of argv
	set js to read (POSIX file jsPath) as «class utf8»
	tell application "Google Chrome"
		repeat with w in windows
			repeat with t in tabs of w
				if (URL of t) contains "gro.gov.uk" then
					set r to execute t javascript js
					return r
				end if
			end repeat
		end repeat
	end tell
	return "no GRO tab"
end run
