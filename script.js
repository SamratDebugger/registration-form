const regForm = document.getElementById("regForm");
regForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fullName = event.target.username.value;
  console.log(fullName);
});
