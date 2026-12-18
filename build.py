"""Copy the static site to the GitHub Pages publishing directory."""
from pathlib import Path
from shutil import copytree

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "site"
OUTPUT = ROOT / "docs"


def main():
    for name in ("index.html", "privacy.html", "consent.html", "thanks.html",
                 "style.css", "quiz.js", "sun.svg", "images/egypt.jpg",
                 "images/sharm.jpg", "images/hurghada.jpg",
                 "images/gouna.jpg", "images/marsa.jpg"):
        if not (SOURCE / name).is_file():
            raise FileNotFoundError(SOURCE / name)
    copytree(SOURCE, OUTPUT, dirs_exist_ok=True)
    (OUTPUT / ".nojekyll").touch()
    print(f"Ready: {OUTPUT}")


if __name__ == "__main__":
    main()
