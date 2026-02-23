function wait(ms){ return new Promise(r => setTimeout(r, ms)); }

async function selectFromDropdown(dataId, value){
  const btn = document.querySelector(`button[data-id="${dataId}"]`);
  if(!btn) return;
  btn.click();
  await wait(400);
  document.querySelectorAll(".dropdown-menu span.text").forEach(span => {
    if(span.innerText.trim() === value){
      span.closest("a").click();
    }
  });
}

async function run(){
  chrome.storage.sync.get(["regNo", "day", "month", "year"], async (data) => {

    if(!data.regNo) return;

    const t = setInterval(() => {
      const u = document.querySelector("#userid");
      if(u){
        u.value = data.regNo;
        u.dispatchEvent(new Event("change",{bubbles:true}));
        clearInterval(t);
      }
    },300);

    await wait(2000);

    if(data.day) await selectFromDropdown("confData1", data.day);
    await wait(600);
    if(data.month) await selectFromDropdown("confData2", data.month);
    await wait(600);
    if(data.year) await selectFromDropdown("confData3", data.year);
  });
}

run();
