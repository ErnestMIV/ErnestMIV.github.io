$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    // toggleGrid();


    // TODO 2 - Create Platforms
createPlatform(100, 625, 200, 20, "crimson");
createPlatform(350, 500, 150, 20, "crimson");
createPlatform(550, 425, 150, 20, "crimson");
createPlatform(750, 300, 300, 20, "black");
createPlatform(1050, 200, 100, 20, "grey");
createBadPlatform(700, 400, 150, 20, "#202737")
createPlatform(1100, 650, 100, 20, "green")
createFakePlatform(1200, 550, 100, 20, "lime")
createFakePlatform(1300, 450, 100, 20, "green")
createFakePlatform(1100, 350, 100, 20, "blue")

    // TODO 3 - Create Collectables
createCollectable("database", 420, 450, 0.5, 0.7);
createCollectable("database", 850, 250, 0);
createCollectable("database", 1100, 150, 0.5, 0.2);
createCollectable("database", 1100, 550, 0.5, 0)

    // TODO 4 - Create Cannons
createCannon("left", 275, 3000);
createCannon("right", 300, 4000);
createCannon("top", 600, 2000);
createCannon("bottom", 900, 1500,)


    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
