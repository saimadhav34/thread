// Slack specific container selectors
const SLACK_THREAD_SIDEBAR = '[data-qa="threads_flexpane"]';
const SLACK_MESSAGE_ELEMENTS = '.c-virtual_list__item, [data-qa="virtual-list-item"]';

function checkSlackThread() {
  // 1. Check if the thread sidebar is even open
  const threadSidebar = document.querySelector(SLACK_THREAD_SIDEBAR);
  
  if (!threadSidebar) {
    console.log("No open Slack thread sidebar detected.");
    return;
  }

  // 2. Count the messages inside the thread panel
  // Note: The first message is always the main parent post, so total minus 1 equals the replies.
  const allMessagesInThread = threadSidebar.querySelectorAll(SLACK_MESSAGE_ELEMENTS);
  const totalMessages = allMessagesInThread.length;
  const replyCount = totalMessages > 0 ? totalMessages - 1 : 0;

  console.log(`Slack Thread Detected! Total Replies: ${replyCount}`);

  // 3. Trigger the PagerDuty alert if replies are 2 or more
  if (replyCount >= 2) {
    console.log("ALERT TRIGGERED: 2 or more replies found!");
    chrome.runtime.sendMessage({ action: "triggerAlarm", count: replyCount });
  }
}

// Check every 5 seconds for fast response time
setInterval(checkSlackThread, 5000);

// Run immediately on injection
checkSlackThread();