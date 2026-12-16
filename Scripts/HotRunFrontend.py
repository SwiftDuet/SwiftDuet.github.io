#!/usr/bin/env python3
"""Runs Astro's development server, which updates the pages as they're edited, and opens the site in the browser.

The site is at http://localhost:4321/Learn/. Stop it with Ctrl+C.
"""

import shutil
import subprocess
import sys
from pathlib import Path

source = Path(__file__).resolve().parent.parent / "FrontendSource"
npm = shutil.which("npm")

if not (source / "node_modules").is_dir() and subprocess.run([npm, "ci"], cwd=source).returncode != 0:
    sys.exit(1)
try:
    sys.exit(subprocess.run([npm, "run", "dev", "--", "--open", "/Learn/"], cwd=source).returncode)
except KeyboardInterrupt:
    pass
