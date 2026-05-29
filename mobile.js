let highestZ = 1;

class Paper {

  constructor(paper) {

    this.paper = paper;

    this.holding = false;

    this.offsetX = 0;
    this.offsetY = 0;

    this.currentX = 0;
    this.currentY = 0;

    this.rotation = Math.random() * 30 - 15;

    this.init();
  }

  init() {

    // Mouse Events
    this.paper.addEventListener("mousedown", (e) => {
      this.startDrag(e.clientX, e.clientY);
    });

    document.addEventListener("mousemove", (e) => {
      this.drag(e.clientX, e.clientY);
    });

    document.addEventListener("mouseup", () => {
      this.stopDrag();
    });

    // Touch Events
    this.paper.addEventListener("touchstart", (e) => {
      const touch = e.touches[0];
      this.startDrag(touch.clientX, touch.clientY);
    });

    document.addEventListener("touchmove", (e) => {

      if(!this.holding) return;

      const touch = e.touches[0];

      this.drag(touch.clientX, touch.clientY);

    }, { passive:false });

    document.addEventListener("touchend", () => {
      this.stopDrag();
    });

  }

  startDrag(x, y) {

    this.holding = true;

    this.paper.style.zIndex = highestZ++;

    this.offsetX = x - this.currentX;
    this.offsetY = y - this.currentY;

  }

  drag(x, y) {

    if(!this.holding) return;

    this.currentX = x - this.offsetX;
    this.currentY = y - this.offsetY;

    this.paper.style.transform =
      `translate(${this.currentX}px, ${this.currentY}px) rotate(${this.rotation}deg)`;

  }

  stopDrag() {
    this.holding = false;
  }

}

const papers = document.querySelectorAll(".paper");

papers.forEach(paper => {
  new Paper(paper);
});