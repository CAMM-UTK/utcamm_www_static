// File URLs cannot supply the browser origin that the embedded player requires.
if (window.location.protocol === "file:") {
  const playbackHelp = document.querySelector(".journal-file-playback");
  if (playbackHelp) playbackHelp.hidden = false;

  const poster = document.querySelector("template.file-video-poster");
  if (poster) {
    poster.parentElement.querySelector("iframe").replaceWith(poster.content.cloneNode(true));
  }
}
