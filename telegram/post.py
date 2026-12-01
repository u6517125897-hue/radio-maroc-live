"""Post today's message from telegram/posts.json to the Telegram channel.

Free: uses the Telegram Bot API only. Runs daily from GitHub Actions
(.github/workflows/telegram.yml). Needs:
  secret   TELEGRAM_BOT_TOKEN  (from @BotFather; never commit it)
  variable TELEGRAM_CHAT_ID    (e.g. @radiomarocLive)
Usage: python3 telegram/post.py [--dry-run] [--index N]
"""
import argparse, datetime, json, os, sys, urllib.error, urllib.parse, urllib.request
from pathlib import Path

DATA = json.loads((Path(__file__).parent / "posts.json").read_text(encoding="utf-8"))

def pick(index):
    posts = DATA["posts"]
    if index is None:  # rotate by day number, so each day gets the next post
        index = datetime.date.today().toordinal()
    return posts[index % len(posts)]

def build(post):
    b = DATA["buttons"]
    keyboard = {"inline_keyboard": [[
        {"text": b["listen"], "url": DATA["site_url"] + "?utm_source=telegram&utm_medium=social"},
        {"text": b["app"], "url": DATA["app_url"]},
    ]]}
    return {
        "photo": DATA["image_base"] + post["image"],
        "caption": post["text"],
        "parse_mode": "HTML",
        "reply_markup": json.dumps(keyboard),
    }

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--index", type=int)
    a = ap.parse_args()
    payload = build(pick(a.index))
    token, chat = os.environ.get("TELEGRAM_BOT_TOKEN", ""), os.environ.get("TELEGRAM_CHAT_ID", "")
    if a.dry_run:
        print(json.dumps(payload, ensure_ascii=False, indent=2)); return
    if not token or not chat:
        print("Telegram not set up yet (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID missing): skipping.")
        return
    payload["chat_id"] = chat
    req = urllib.request.Request(
        f"https://api.telegram.org/bot{token}/sendPhoto",
        data=urllib.parse.urlencode(payload).encode(), method="POST")
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            res = json.load(r)
    except urllib.error.HTTPError as e:
        res = json.load(e)
    if not res.get("ok"):
        print("Telegram error:", res.get("description"), file=sys.stderr); sys.exit(1)
    print("Posted message", res["result"]["message_id"], "to", chat)

if __name__ == "__main__":
    main()
