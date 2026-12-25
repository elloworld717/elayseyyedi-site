const arrow = document.querySelector(".arrow");
const ink = arrow.getContext("2d");
arrow.width = 240;
arrow.height = 160;

ink.strokeStyle = "white";
ink.lineWidth = 11;
ink.lineCap = "round";
ink.lineJoin = "round";

ink.beginPath();

ink.moveTo(228, 20);
ink.quadraticCurveTo(91, 20, 24, 90);

ink.moveTo(32, 39);
ink.lineTo(24, 90);
ink.lineTo(75, 80);

ink.stroke();