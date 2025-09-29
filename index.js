const text = document.getElementById('text');
const slider = document.getElementById('colorSlider');
slider.addEventListener('input', function () {
const hue = slider.value;
/*hsl(hue, saturation, lightness)*/
const color = `hsl(${hue}, 100%, 50%)`;
text.style.color = color;});