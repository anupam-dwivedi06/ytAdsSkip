

console.log("Stealth YouTube Ad Skipper Loaded");

const stealthSkip = () => {
  const video = document.querySelector('video');
  const adShowing = document.querySelector('.ad-showing');

  if (adShowing && video) {
   
    video.muted = true;

    video.playbackRate = 16;
    
    if (isFinite(video.duration)) {
      video.currentTime = video.duration - 0.1;
    }
    
    console.log("Ad bypassed via playback manipulation.");

    const skip_btn = document.querySelector('.ytp-skip-ad-button')
    if(skip_btn){
      skip_btn.click();
      console.log("Add Skipped");
    }
  }
};

const observer = new MutationObserver(stealthSkip);

observer.observe(document.body, {
  childList: true,
  subtree: true
});
