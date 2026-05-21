chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "triggerAlarm") {
    console.log(`ALARM! Thread has ${message.count} replies.`);
    
    // PagerDuty style high-pitch beep using Web Audio API (Zero external assets needed)
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      if (tabs[0]) {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          func: playSiren
        });
      }
    });
  }
});

// This function injects a literal synth siren into the browser tab
function playSiren() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  
  // High-intensity PagerDuty alternating beep
  let time = audioCtx.currentTime;
  for (let i = 0; i < 5; i++) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sawtooth';
    // Alternate frequencies for that piercing "alarm" sound
    osc.frequency.setValueAtTime(i % 2 === 0 ? 880 : 1200, time); 
    
    gain.gain.setValueAtTime(0.5, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.4);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(time);
    osc.stop(time + 0.5);
    time += 0.6; // spacing between beeps
  }
}