/* Visitor and play counts, through GoatCounter (free, no cookies).
   1. Make an account at https://www.goatcounter.com/signup and pick a code.
   2. Put that code between the quotes below and commit.
   3. See the numbers at https://YOURCODE.goatcounter.com */
const GOATCOUNTER_CODE = 'believer';

(() => {
  let plays = 0;
  const waiting = [];
  const send = name => window.goatcounter?.count
    ? window.goatcounter.count({ path: name, title: name, event: true })
    : waiting.push(name);

  window.vanaCount = name => {
    if (!GOATCOUNTER_CODE) return;
    // "play" is the first ride after opening the link, "play-again" is every ride after it
    send(name === 'play' && plays++ ? 'play-again' : name);
  };

  if (!GOATCOUNTER_CODE) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  s.onload = () => waiting.splice(0).forEach(send);
  document.head.append(s);
})();
