# 🧮 Vanilla JavaScript Calculator

A responsive web calculator built from scratch with HTML, CSS and plain
JavaScript. No frameworks or libraries. It handles chained operations,
decimals and the edge cases that usually break simple calculators.

**🔗 Live demo:** [calculator.dgmastudios.com](https://calculator.dgmastudios.com)

## 📸 Screenshots

| Desktop | Mobile |
|---------|--------|
| ![Calculator on desktop](docs/screenshots/desktop.png) | ![Calculator on mobile](docs/screenshots/mobile.png) |

## 🛠️ Tech Stack

- **Structure:** Semantic HTML5
- **Styling:** CSS3 (Flexbox, Grid, Custom Properties, Hover Transitions)
- **Logic:** Vanilla JavaScript (ES6+)
- **Hosting:** Vercel

## ⚙️ Features

- **Calculation state:** tracks the current operand, the previous operand
  and the selected operator, so operations can be chained.
- **Edge-case handling:** blocks multiple decimal points in one number and
  replaces the operator when you press two in a row, instead of breaking.
- **Clear:** resets the full calculator state in one click.
- **Event-driven UI:** button clicks update the display instantly.
- **Responsive layout:** scales from desktop down to phone screens.

## 🚀 Run it locally

No build step needed:

```bash
git clone https://github.com/GiwrgosMpaos/calculator.git
cd calculator
```

Then open `index.html` in your browser.

## 💡 What I Learned

- **State lives in variables, not the display.** Keeping the operands and
  operator in JavaScript variables, rather than reading values back from
  the screen, made the logic predictable.
- **Users press buttons in the "wrong" order.** Double decimals and repeated
  operators were the first bugs I hit, and handling them taught me to think
  about every possible input sequence.
- **CSS Grid fits button layouts.** A calculator keypad is a natural grid,
  and building it with Grid made the responsive version almost free.
