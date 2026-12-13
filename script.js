function wrapText(ctx, text, x, y, maxWidth, lineHeight, scaleX, scaleY) {
  const segmentObj = new Intl.Segmenter(undefined, { granularity: "word" });
  let words = Array.from(segmentObj.segment(text)).map((x) => x.segment);
  let line = "";
  let lines = [];

  for (let n = 0; n < words.length; n++) {
    let testLine = line + words[n];
    let temp = ctx.measureText(testLine).width * scaleX;
    if (temp > maxWidth && n > 0) {
      lines.push(line);
      line = words[n];
    } else {
      line = testLine;
    }
  }
  lines.push(line);

  let totalHeight = (lines.length - 1) * lineHeight * scaleY;

  let startY = y - totalHeight / 2;

  for (let n = 0; n < lines.length; n++) {
    ctx.save();

    ctx.translate(x, startY);
    ctx.scale(scaleX, scaleY);
    ctx.fillText(lines[n], 0, 0);
    ctx.restore();

    startY += lineHeight * scaleY;
  }
}

let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
let scaleX = 1.2;
let scaleY = 1.6;
let lineHeight = 24 * (scaleY + 0.5);

ctx.fillStyle = "black";
ctx.font = " 50px Arial";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.filter = "blur(1.3px)";

let text = "";
let input = document.getElementById("lyric-input");

input.addEventListener("input", (event) => {
  text = input.value;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  wrapText(
    ctx,
    text,
    canvas.width / 2,
    canvas.height / 2,
    canvas.width - scaleX,
    lineHeight,
    scaleX,
    scaleY,
  );
});
