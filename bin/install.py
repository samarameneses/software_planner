#!/usr/bin/env python3

import argparse
import os
import shutil
import sys
from pathlib import Path


SKILL_NAME = "software-planner"
PACKAGE_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_TARGET_ROOT = Path.home() / ".codex" / "skills"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        prog="software-planner",
        description="Install the Software Planner Codex skill.",
    )
    parser.add_argument(
        "--target",
        default=str(DEFAULT_TARGET_ROOT),
        help="Skills directory to install into. Default: ~/.codex/skills",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Replace an existing installation if present.",
    )
    return parser.parse_args()


def expand_path(raw_path: str) -> Path:
    return Path(os.path.expanduser(raw_path)).resolve()


def copy_tree(source: Path, target: Path) -> None:
    target.mkdir(parents=True, exist_ok=True)
    for item in source.iterdir():
        source_item = source / item.name
        target_item = target / item.name
        if source_item.is_dir():
            copy_tree(source_item, target_item)
        elif source_item.is_file():
            shutil.copy2(source_item, target_item)


def install() -> int:
    args = parse_args()
    target_root = expand_path(args.target)
    target_dir = target_root / SKILL_NAME

    required_paths = [
        PACKAGE_ROOT / "SKILL.md",
        PACKAGE_ROOT / "templates",
        PACKAGE_ROOT / "references",
    ]

    for required_path in required_paths:
        if not required_path.exists():
            print(
                f"Install failed: package is missing required path: {required_path.name}",
                file=sys.stderr,
            )
            return 1

    if target_dir.exists():
        if not args.force:
            print(f"Software Planner is already installed at {target_dir}", file=sys.stderr)
            print("Run again with --force to replace it.", file=sys.stderr)
            return 1
        shutil.rmtree(target_dir)

    target_root.mkdir(parents=True, exist_ok=True)
    target_dir.mkdir(parents=True, exist_ok=True)

    shutil.copy2(PACKAGE_ROOT / "SKILL.md", target_dir / "SKILL.md")
    copy_tree(PACKAGE_ROOT / "templates", target_dir / "templates")
    copy_tree(PACKAGE_ROOT / "references", target_dir / "references")

    print("Software Planner skill installed successfully.")
    print(f"Location: {target_dir}")
    print("")
    print("Restart Codex if it was already open, then ask:")
    print("Use software-planner to plan a SaaS for jiu-jitsu academy management.")
    return 0


if __name__ == "__main__":
    raise SystemExit(install())
