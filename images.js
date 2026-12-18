const labs = [1, 2, 3, 4];

// --- Build the page -----------------------------------------------------

const gallery = document.getElementById("gallery");
const picker = document.getElementById("picker");
const dateLabel = document.getElementById("date");

// Today in UTC as YYYY-MM-DD
const todayUTC = new Date().toISOString().slice(0, 10);



async function render(date) {
  // console.log(date)
  var dateArr = date.split('-');
  var epoch = new Date(dateArr[0], dateArr[1] - 1, dateArr[2], 0, 0).getTime() / 1000;
  // console.log(epoch);
  gallery.replaceChildren();
  const seed = Math.floor(epoch / (60 * 60 * 24));  // epoch days
  console.log(seed);
  for (const lab of labs) {
    gallery.appendChild(await getCanvas(lab, seed));
  };
}

// Move the picker by a number of days (UTC) and redraw
function shiftDay(delta) {
  const d = new Date((picker.value || todayUTC) + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + delta);
  picker.value = d.toISOString().slice(0, 10);
  render(picker.value);
}
document.getElementById("prev").addEventListener("click", () => shiftDay(-1));
document.getElementById("next").addEventListener("click", () => shiftDay(1));

// get date from picker
picker.value = todayUTC;
picker.addEventListener("change", () => {
  if (picker.value) render(picker.value);   // ignore a cleared field
});
render(todayUTC);
