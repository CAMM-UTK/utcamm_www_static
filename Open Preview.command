#!/bin/zsh
set -eu
cd -- "${0:A:h}"
# Finder may not inherit the MacPorts search path from the user's shell.
export PATH="/opt/local/bin:$PATH"
if ! command -v hugo >/dev/null; then
  print 'Install Hugo 0.170.0 or later, then reopen this launcher.'
  exit 1
fi
print 'Opening http://localhost:1313/ in your browser. Save edits and refresh to see them.'
exec hugo server --bind 127.0.0.1 --baseURL http://localhost:1313/ --port 1313 --buildDrafts --renderToMemory --disableLiveReload --openBrowser
