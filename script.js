// Configura aquí la fecha del evento (Año, Mes [0-11], Día, Hora, Minutos)
// Nota: En JavaScript los meses van de 0 a 11 (0 = Enero, 10 = Noviembre)
const eventDate = new Date(2026, 10, 15, 17, 0, 0).getTime();

const countdownFunc = setInterval(() => {
  const now = new Date().getTime();
  const difference = eventDate - now;

  if (difference < 0) {
    clearInterval(countdownFunc);
    document.getElementById("countdown").innerHTML = "<h3>¡Llegó el gran día!</h3>";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days < 10 ? '0' + days : days;
  document.getElementById("hours").innerText = hours < 10 ? '0' + hours : hours;
  document.getElementById("minutes").innerText = minutes < 10 ? '0' + minutes : minutes;
  document.getElementById("seconds").innerText = seconds < 10 ? '0' + seconds : seconds;
}, 1000);