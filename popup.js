document.addEventListener("DOMContentLoaded", () => {
  const regNo = document.getElementById("regNo");
  const day = document.getElementById("day");
  const month = document.getElementById("month");
  const year = document.getElementById("year");

  chrome.storage.sync.get(["regNo", "day", "month", "year"], (data) => {
    if (data.regNo) regNo.value = data.regNo;
    if (data.day) day.value = data.day;
    if (data.month) month.value = data.month;
    if (data.year) year.value = data.year;
  });

  document.getElementById("saveBtn").addEventListener("click", () => {
    chrome.storage.sync.set({
      regNo: regNo.value,
      day: day.value,
      month: month.value,
      year: year.value
    }, () => {
      alert("Details Saved!");
    });
  });

  document.getElementById("openBtn").addEventListener("click", () => {
    chrome.tabs.create({
      url: "https://rrb.digialm.com/EForms/configuredHtml/33015/96410/login.html"
    });
  });
});
