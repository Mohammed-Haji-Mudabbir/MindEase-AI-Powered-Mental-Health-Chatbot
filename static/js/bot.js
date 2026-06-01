function updateTime() {
  const now = new Date();
  const hours = ("0" + now.getHours()).slice(-2);
  const minutes = ("0" + now.getMinutes()).slice(-2);
  document.getElementById("clock").textContent = `${hours}:${minutes}`;
}
setInterval(updateTime, 1000);

// Chatbot toggle behavior
document.getElementById("chatbot_toggle").onclick = function () {
  const chatbot = document.getElementById("chatbot");
  const toggleIcons = document.getElementById("chatbot_toggle").children;

  if (chatbot.classList.contains("collapsed")) {
    chatbot.classList.remove("collapsed");
    toggleIcons[0].style.display = "none";
    toggleIcons[1].style.display = "";
    setTimeout(() => addResponseMsg("Hi"), 1000);
  } else {
    chatbot.classList.add("collapsed");
    toggleIcons[0].style.display = "";
    toggleIcons[1].style.display = "none";
  }
};

// Constants
const msgerForm = get(".msger-inputarea");
const msgerInput = get(".msger-input");
const msgerChat = get(".msger-chat");

const BOT_IMG = "static/img/mhcicon.png";
const PERSON_IMG = "static/img/person.png";
const BOT_NAME = "MindEase Bot";
const PERSON_NAME = "You";

// Form submit
msgerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const msgText = msgerInput.value.trim();
  if (!msgText) return;
  appendMessage(PERSON_NAME, PERSON_IMG, "right", msgText);
  msgerInput.value = "";
  botResponse(msgText);
});

// Add messages to chat
function appendMessage(name, img, side, text) {
  const msgHTML = `
    <div class="msg ${side}-msg">
      <div class="msg-img" style="background-image: url(${img})"></div>
      <div class="msg-bubble">
        <div class="msg-info">
          <div class="msg-info-name">${name}</div>
          <div class="msg-info-time">${formatDate(new Date())}</div>
        </div>
        <div class="msg-text">${text}</div>
      </div>
    </div>
  `;
  msgerChat.insertAdjacentHTML("beforeend", msgHTML);
  msgerChat.scrollTop += 500;
}

// Fetch bot response
function botResponse(rawText) {
  $.get("/get", { msg: rawText }).done(function (data) {
    appendMessage(BOT_NAME, BOT_IMG, "left", data);
  });
}

// Utilities
function get(selector, root = document) {
  return root.querySelector(selector);
}

function formatDate(date) {
  const h = "0" + date.getHours();
  const m = "0" + date.getMinutes();
  return `${h.slice(-2)}:${m.slice(-2)}`;
}
