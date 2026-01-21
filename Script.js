function openEnvelope() {
  const envelope = document.getElementById("envelope");
  envelope.classList.add("opened");
  setTimeout(() => {
    window.location.href = "events.html";
  }, 700);
}
