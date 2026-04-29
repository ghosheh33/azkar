chrome.runtime.onInstalled.addListener(() => {
    let waqt_10 = new Date();
    waqt_10.setHours(10, 0, 0, 0);
    if (Date.now() > waqt_10.getTime()) waqt_10.setDate(waqt_10.getDate() + 1);

    chrome.alarms.create("tathkeer_10", {
        when: waqt_10.getTime(),
        periodInMinutes: 1440
    });

    let waqt_17 = new Date();
    waqt_17.setHours(17, 0, 0, 0);
    if (Date.now() > waqt_17.getTime()) waqt_17.setDate(waqt_17.getDate() + 1);

    chrome.alarms.create("tathkeer_17", {
        when: waqt_17.getTime(),
        periodInMinutes: 1440
    });
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === "tathkeer_10" || alarm.name === "tathkeer_17") {
        chrome.notifications.create({
            type: "basic",
            iconUrl: "icons/icon128.png",
            title: "تذكير بالأذكار",
            message: "حان الآن موعد قراءة الأذكار.",
            priority: 2
        });
    }
});