session = JSON.parse(localStorage.currentBits || "null");
go(0);
tick();
setInterval(tick, 500);
