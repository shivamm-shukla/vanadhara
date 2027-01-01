# Vanadhara - free jungle river surfing game

![Vanadhara](cover.jpg)

Vanadhara is a free 3D browser game made with three.js for phones and computers. Surf a wild jungle river, ride ramps into the air, fly over waterfalls and get away from the crocodiles.

**Play:** https://shivamm-shukla.github.io/vanadhara/

[How to play](https://shivamm-shukla.github.io/vanadhara/how-to-play.html)

## Controls

| | Phone | Keyboard |
|---|---|---|
| Steer | Drag left or right | Left and right arrows |
| Go faster | Hold your finger down on the water | Hold left Shift |
| Jump | Swipe up, harder for higher | Up arrow or Space, hold for higher |
| Fly higher or lower | Drag up or down in the air | Up and down arrows |
| Backflip | Tap in the air after a big jump | Space |
| Loop | Hold still while gliding | Hold Space while gliding |

## Run it locally

```
python3 -m http.server
```

Then open http://localhost:8000.

To change the game, edit `src/game.html` and run `python3 src/build.py`. It writes `index.html` and `game.js`. The art lives in `art/`, with lighter copies for the first load in `art/small/`.

## Visitor counts

`stats.js` counts page opens, plays and replays through GoatCounter. Add your code at the top of that file to switch it on.

## Credits

- [fflate](https://github.com/101arrowz/fflate), MIT License
- [three.js](https://threejs.org), MIT License
- Foliage, bark, ground and rock scans derived from [ez-tree](https://github.com/dgreenheck/ez-tree) by Daniel Greenheck, MIT License
- Rider body based on [MakeHuman](http://www.makehumancommunity.org) data, CC0
