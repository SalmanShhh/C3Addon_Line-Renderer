export const config = {
  listName: "Set wave",
  displayText: "Set {my} wave to magnitude {0}, wavelength {1}, period {2}, {3}, {4}",
  description: "Make the line ripple, like the Sine behavior.",
  params: [
    { id: "magnitude", name: "Magnitude", desc: "How far the line moves either side, in pixels. 0 turns the wave off.", type: "number", initialValue: "10" },
    { id: "wavelength", name: "Wavelength", desc: "The length of one full wave along the line, in pixels.", type: "number", initialValue: "100" },
    { id: "period", name: "Period", desc: "The duration of one wave cycle, in seconds. 0 keeps the wave still; a negative value reverses it.", type: "number", initialValue: "1" },
    {
      id: "movement", name: "Movement", desc: "The direction the line moves in.", type: "combo", initialValue: "perpendicular",
      items: [{ x_only: "Horizontal" }, { y_only: "Vertical" }, { both: "Horizontal and vertical" }, { perpendicular: "Across the line" }, { z_only: "Z elevation" }],
    },
    {
      id: "shape", name: "Wave", desc: "The wave shape.", type: "combo", initialValue: "sine",
      items: [{ sine: "Sine" }, { triangle: "Triangle" }, { sawtooth: "Sawtooth" }, { reverse_sawtooth: "Reverse sawtooth" }, { square: "Square" }],
    },
  ],
};

export const expose = true;

export default function (magnitude, wavelength, period, movement, shape) {
  this._setWaveMagnitude(magnitude);
  this._setWavelength(wavelength);
  this._setWavePeriod(period);
  this._setWaveMovement(movement);
  this._setWaveShape(shape);
}
