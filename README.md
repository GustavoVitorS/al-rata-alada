# < ? > Al Rata Alada

An unofficial fan tribute to *The Batman* (2022) by [Gustavo Vitor](https://github.com/GustavoVitorS). A green terminal comes online, symbols settle into words, and a single riddle waits for your reply.

[Live Demo](https://gustavovitors.github.io/al-rata-alada/) · [Repository](https://github.com/GustavoVitorS/al-rata-alada) · [Animation Gallery](https://github.com/GustavoVitorS/Animations-made-with-javascript)

## Current Version — V2

[![Terminal displaying the original riddle beside an animated question mark](docs/v2.png)](https://gustavovitors.github.io/al-rata-alada/)

## How to Play

1. Watch the connection sequence or select **Skip**.
2. Read the message. Choose **PT-BR** to switch to Brazilian Portuguese.
3. Type your answer and press **Enter** or **Send**. Both languages work in either interface.
4. Try the two hints if you get stuck. You can retry as often as you like.

The sound button enables short synthesized terminal tones. Audio starts muted. The reduced motion preference skips the startup sequence and freezes the animated symbol.

## Mobile Layout

<img src="docs/mobile.png" width="280" alt="Portrait layout with the prompt and touch controls">

The symbol moves beside the connection log in portrait mode. On short screens, the page scrolls so that the answer field and controls remain reachable.

## Original Version — V1

![Original scrambled text animation](docs/v1.png)

The first version cycled through a sequence of messages. V2 keeps its English riddle and character scramble. The terminal now waits for a response before revealing the ending.

| Feature | V1 | V2 |
| --- | --- | --- |
| Sequence | Repeating text | Simulated connection, challenge and ending |
| Input | Passive viewing | Keyboard and touch, hints and retry |
| Visuals | Green text on black | CRT scanlines and a question mark built from changing glyphs |
| Language | English | English and Brazilian Portuguese |

## Behind the Terminal

Canvas 2D draws a question mark into an offscreen mask. JavaScript samples that mask on a grid and changes individual characters to create the moving symbol. CSS adds the screen glow and scanlines. The Web Audio API produces the optional key sounds.

The connection log is fictional. The page runs locally without network probes. Answers stay in memory and are never sent to a server. The ending includes an optional external link to [Rataalada](https://www.rataalada.com/).

## Running Locally

Open `index.html` directly or start a local server.

```bash
git clone https://github.com/GustavoVitorS/al-rata-alada.git
cd al-rata-alada
python3 -m http.server 8765 --bind 127.0.0.1
```

Visit [localhost:8765](http://localhost:8765/). No build step or downloads are required to play.

## Project Structure

- `index.html` contains the terminal layout and answer form.
- `style.css` defines the phosphor display, responsive layout and motion preferences.
- `script.js` handles the two languages, input, animation and sound.
- `docs/` contains the original and current browser captures.

This independent fan project is unaffiliated with DC and Warner Bros.
