'use strict';
const sound = (() => {
  const button = document.getElementById('tank-bgm');
  const session = navigator.mediaSession;
  const channels = [];
  let pausedMix = [];

  function active() {
    return channels.some(channel => channel.active());
  }

  function update() {
    const on = active();
    button.textContent = on ? '♫ ON' : '♫ OFF';
    button.setAttribute('aria-pressed', String(on));
    if (session) session.playbackState = on ? 'playing' : 'paused';
  }

  function stop() {
    const playingChannels = channels.filter(channel => channel.active());
    if (!playingChannels.length) return;
    pausedMix = playingChannels;
    for (const channel of playingChannels) channel.pause();
    update();
  }

  function resume() {
    if (active() || !channels.length) return;
    const mix = pausedMix.length ? pausedMix : [channels[0]];
    pausedMix = [];
    const playback = mix.map(channel => channel.play());
    update();
    return Promise.all(playback);
  }

  button.onclick = () => active() ? stop() : resume();
  if (session) {
    if ('MediaMetadata' in window) {
      session.metadata = new MediaMetadata({
        title: 'Lo-fi Fish',
        artwork: [{ src: new URL('icon-192.png', location.href).href, sizes: '192x192', type: 'image/png' }]
      });
    }
    for (const [action, handler] of [['play', resume], ['pause', stop], ['stop', stop]]) {
      try { session.setActionHandler(action, handler); } catch {}
    }
  }

  return {
    add(channel) { channels.push(channel); },
    update,
    play(channel) {
      pausedMix = [];
      return channel.play();
    }
  };
})();
