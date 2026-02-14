const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const story = [
  "Scene 1: You wake up in an abandoned village. The air smells of smoke.",
  "Scene 2: Empty houses surround you. No people. No sound.",
  "Scene 3: You search for food, but every store is looted.",
  "Scene 4: Hunger grows stronger. The silence becomes heavier.",
  "Scene 5: A narrow path leads into a dark forest.",
  "Scene 6: The forest whispers as you walk deeper.",
  "Scene 7: You hear footsteps behind you — but see nothing.",
  "Scene 8: Night falls. You must decide whether to continue or leave.",
  "Scene 9: You move forward despite fear.",
  "Scene 10: A light appears in the distance.",
  "Final Scene: You survived the journey, stronger than before."
];

let index = 0;

app.get("/", (req, res) => {
  index = 0;
  res.render("index", {
    text: "Welcome to the Adventure. Press Enter to begin.",
    ended: false
  });
});

app.post("/enter", (req, res) => {
  if (index < story.length) {
    res.render("index", {
      text: story[index],
      ended: false
    });
    index++;
  } else {
    res.render("index", {
      text: "The adventure ends here.",
      ended: true
    });
  }
});

app.post("/leave", (req, res) => {
  index = 0;
  res.render("index", {
    text: "You have left the adventure.",
    ended: true
  });
});

app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});