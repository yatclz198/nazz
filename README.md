# Anagram Rush

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/yatclz198/nazz/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/yatclz198/nazz/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Anagram Rush** is a fast, addictive timed word game — built for the [make.fun bounty "Build a Word Game People Want to Play"](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

> 60 seconds. One letter set. How many words can you find?

## ▶️ Play it

- **Online:** https://yatclz198.github.io/nazz/
- **Offline:** download this repo and open `index.html` in any browser. No install, no build step, no internet needed.

## 🎮 How to play

1. You get 6–7 letters (for example `R E T A I N S`).
2. Tap letter tiles — or type on your keyboard — to build a word, then **Submit** (or press **Enter**).
3. Words must be **3+ letters** and use only the letters shown, each at most as often as it appears.
4. Each round lasts **60 seconds**. There are **5 rounds** per game, with a new letter set every round.
5. Beat your best score — it is saved on your device.

See [GUIDE.md](GUIDE.md) for the full guide.

## ✨ Features

- **Combo multiplier** — find words in a row to boost points up to **×2.0**
- **Scoring by length** — 3 letters = 10, 4 = 20, 5 = 40, 6 = 70, 7 = 120 points
- **Hints** — reveal a word for 25 points when you are stuck
- **Shuffle** — rearrange the tiles to spot new words
- **Keyboard + touch** — type letters, Enter to submit, Backspace to undo
- **Sound effects** — cheerful WebAudio beeps with a mute toggle
- **Pause** — stop the clock whenever you need a breath
- **Best score** — saved locally, chase it every game
- **14 letter sets** — RETAINS, PLANETS, GARDENS, FLOWERS, CASTLE, BRIGHT, WINTER, SUMMER, MONKEY, KITTEN, SPARKLE, RAINBOW, DOLPHIN, JOURNEY — shuffled every game, each with dozens of possible words
- **Fully offline** — one self-contained `index.html`, zero external assets, zero tracking

## 🛠️ Tech

A single `index.html` (HTML + CSS + JS, no dependencies, no build step). The word list (~3,000 common English words, 3–7 letters) is embedded in the file and every letter set is verified to have at least 8 findable words.

## 📄 License

MIT — see [LICENSE](LICENSE).
