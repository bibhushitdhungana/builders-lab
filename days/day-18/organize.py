"""
File organizer: sorts a messy folder (like Downloads) into subfolders by file type.

How to run (Windows):
  1. Install Python from https://www.python.org/downloads/ (tick "Add Python to PATH")
  2. Open a terminal in the folder where this file is
  3. Preview first:   python organize.py "C:\\Users\\you\\Downloads" --dry-run
  4. Then for real:   python organize.py "C:\\Users\\you\\Downloads"
"""
import shutil
import sys
from pathlib import Path

GROUPS = {
    "Images":    {".jpg", ".jpeg", ".png", ".gif", ".webp", ".heic", ".svg", ".bmp"},
    "Videos":    {".mp4", ".mov", ".mkv", ".avi", ".webm"},
    "Music":     {".mp3", ".wav", ".m4a", ".flac", ".aac"},
    "Documents": {".pdf", ".doc", ".docx", ".txt", ".ppt", ".pptx", ".xls", ".xlsx", ".csv", ".md"},
    "Archives":  {".zip", ".rar", ".7z", ".tar", ".gz"},
    "Code":      {".py", ".js", ".html", ".css", ".json", ".java", ".c", ".cpp"},
    "Installers":{".exe", ".msi", ".apk", ".dmg"},
}


def group_for(path: Path) -> str:
    ext = path.suffix.lower()
    for name, exts in GROUPS.items():
        if ext in exts:
            return name
    return "Other"


def organize(folder: Path, dry_run: bool) -> None:
    moved = 0
    for item in folder.iterdir():
        if not item.is_file() or item.name.startswith("."):
            continue
        dest_dir = folder / group_for(item)
        dest = dest_dir / item.name
        n = 1
        while dest.exists():  # never overwrite: add (1), (2)...
            dest = dest_dir / f"{item.stem} ({n}){item.suffix}"
            n += 1
        print(f"{'[preview] ' if dry_run else ''}{item.name}  ->  {dest_dir.name}/")
        if not dry_run:
            dest_dir.mkdir(exist_ok=True)
            shutil.move(str(item), str(dest))
        moved += 1
    print(f"\n{moved} file(s) {'would be organized' if dry_run else 'organized'}.")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    target = Path(sys.argv[1]).expanduser()
    if not target.is_dir():
        print(f"Not a folder: {target}")
        sys.exit(1)
    organize(target, dry_run="--dry-run" in sys.argv)
