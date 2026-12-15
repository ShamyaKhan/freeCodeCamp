export function MoodBoardItem({ color, image, description }) {
  return (
    <div class="mood-board-item" style={{ backgroundColor: color }}>
      <img class="mood-board-image" src={image} />
      <h3 className="mood-board-text">{description}</h3>
    </div>
  );
}

export function MoodBoard() {
  return (
    <div>
      <h1 className="mood-board-heading">Destination Mood Board</h1>
      <div className="mood-board">
        <MoodBoardItem
          color="cyan"
          image="https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg"
          description="Mountain"
        />
        <MoodBoardItem
          color="magenta"
          image="https://cdn.freecodecamp.org/curriculum/labs/shore.jpg"
          description="Ocean"
        />
        <MoodBoardItem
          color="green"
          image="https://cdn.freecodecamp.org/curriculum/labs/grass.jpg"
          description="River"
        />
      </div>
    </div>
  );
}
