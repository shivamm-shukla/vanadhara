# Vanadhara

![Vanadhara](cover.jpg)

Surf a wild jungle river, ride ramps into the air, fly over waterfalls and get away from the crocodiles.

**Play:** https://shivamm-shukla.github.io/vanadhara/

## Controls

| | Phone | Keyboard |
|---|---|---|
| Steer | Drag left or right | Left and right arrows |
| Jump | Swipe up | Up arrow or Space |
| Fly higher or lower | Drag up or down in the air | Up and down arrows |
| Backflip | Tap in the air | Space |

## Run it locally

```
python3 -m http.server
```

Then open http://localhost:8000.

To change the game, edit `src/game.html` and run `python3 src/build.py`. It writes `index.html`.

## Visitor counts

`stats.js` counts page opens, plays and replays through GoatCounter. Add your code at the top of that file to switch it on.

## Credits

- [three.js](https://threejs.org), MIT License
- Foliage, bark, ground and rock scans derived from [ez-tree](https://github.com/dgreenheck/ez-tree) by Daniel Greenheck, MIT License
- Rider body based on [MakeHuman](http://www.makehumancommunity.org) data, CC0
