const BASE_URL =
  "https://open.er-api.com/v6/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


const swapBtn = document.querySelector(".fa-arrow-right-arrow-left");

swapBtn.addEventListener("click", () => {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateExchangeRate();
});


for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateExchangeRate = async () => {
  try {
    let amountInput = document.querySelector(".amount input");
    let amtVal = parseFloat(amountInput.value);

    if (isNaN(amtVal) || amtVal <= 0) {
      amtVal = 1;
      amountInput.value = "1";
    }

    msg.innerText = "Fetching latest rates...";

    const URL = `${BASE_URL}/${fromCurr.value}`;
    msg.innerHTML = `<span class="loading">Converting...</span>`;
    let response = await fetch(URL);
    let data = await response.json();

    let rate = data.rates[toCurr.value];

    let formattedFrom = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: fromCurr.value,
}).format(amtVal);

let formattedTo = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: toCurr.value,
}).format(amtVal * rate);

msg.innerText = `${formattedFrom} = ${formattedTo}`;
msg.classList.add("fade-in");

setTimeout(() => {
  msg.classList.remove("fade-in");
}, 500);
  } catch (error) {
    console.log(error);
    msg.innerText = "Something went wrong!";
  }
};
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});