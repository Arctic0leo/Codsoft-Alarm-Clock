let alarmList = [];
let ringing = false;

function updateClock() {
    const now = new Date();
    let h = now.getHours().toString().padStart(2, "0");
    let m = now.getMinutes().toString().padStart(2, "0");
    let s = now.getSeconds().toString().padStart(2, "0");

    const currentTime = `${h}:${m}:${s}`;
    document.getElementById("clock").innerText = currentTime;

    // Trigger alarm exactly at hh:mm:00
    if (!ringing) {
        alarmList.forEach(alarm => {
            if (alarm.time === `${h}:${m}` && s === "00") {
                ringAlarm();
            }
        });
    }
}

function setAlarm() {
    let input = document.getElementById("alarmTime").value;
    if (!input) {
        alert("Please select a time!");
        return;
    }

    if (alarmList.some(a => a.time === input)) {
        alert("Alarm already exists!");
        return;
    }

    alarmList.push({ time: input });
    displayAlarms();
}

function displayAlarms() {
    const list = document.getElementById("alarmList");
    list.innerHTML = "";

    alarmList.forEach((alarm, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${alarm.time}
            <button class="delete-btn" onclick="deleteAlarm(${index})">X</button>
        `;
        list.appendChild(li);
    });
}

function deleteAlarm(index) {
    alarmList.splice(index, 1);
    displayAlarms();
}

function ringAlarm() {
    ringing = true;
    const sound = document.getElementById("alarmSound");
    sound.play();

    showSnoozePopup();
}

function showSnoozePopup() {
    const popup = document.createElement("div");
    popup.id = "snoozePopup";
    popup.style.position = "fixed";
    popup.style.bottom = "20px";
    popup.style.right = "20px";
    popup.style.padding = "20px";
    popup.style.background = "rgba(0,0,0,0.8)";
    popup.style.color = "#fff";
    popup.style.borderRadius = "10px";
    popup.style.zIndex = "9999";
    popup.style.boxShadow = "0 0 10px #000";
    popup.innerHTML = `
        ⏰ Alarm Ringing!<br><br>
        <button id="snoozeBtn" style="padding:8px 15px;border:none;border-radius:5px;background:#00c3ff;color:#000;cursor:pointer;font-weight:bold;">Snooze</button>
        &nbsp;
        <button id="dismissBtn" style="padding:8px 15px;border:none;border-radius:5px;background:red;color:#fff;cursor:pointer;font-weight:bold;">Dismiss</button>
    `;

    document.body.appendChild(popup);

    document.getElementById("snoozeBtn").onclick = snoozeAlarm;
    document.getElementById("dismissBtn").onclick = dismissAlarm;
}

function snoozeAlarm() {
    const sound = document.getElementById("alarmSound");
    sound.pause();
    sound.currentTime = 0;

    let now = new Date();
    now.setMinutes(now.getMinutes() + 2); // snooze for 5 minutes

    let h = now.getHours().toString().padStart(2, "0");
    let m = now.getMinutes().toString().padStart(2, "0");

    // Add snooze alarm
    alarmList.push({ time: `${h}:${m}` });
    displayAlarms();

    ringing = false;
    closePopup();
}

function dismissAlarm() {
    const sound = document.getElementById("alarmSound");
    sound.pause();
    sound.currentTime = 0;

    ringing = false;
    closePopup();
}

function closePopup() {
    const popup = document.getElementById("snoozePopup");
    if (popup) popup.remove();
}

setInterval(updateClock, 1000);
