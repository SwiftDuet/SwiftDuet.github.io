#!/usr/bin/env python3
"""Makes the site, from FrontendSource into FrontendSource/dist, as it's published.

It installs the site's dependencies if they're missing.
"""

import shutil
import subprocess
import sys
from pathlib import Path

source = Path(__file__).resolve().parent.parent / "FrontendSource"
npm = shutil.which("npm")


def run(command):
    """Runs a command in FrontendSource, and stops the script if it fails."""
    if subprocess.run(command, cwd=source).returncode != 0:
        sys.exit(1)


if not (source / "node_modules").is_dir():
    run([npm, "ci"])
run([npm, "run", "build"])
