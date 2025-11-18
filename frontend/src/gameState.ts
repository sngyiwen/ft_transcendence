export let gameRunning = false;
export let currentGameType: 'pong' | 'snake' | null = null;

export function startGame(gameType: 'pong' | 'snake'): void {
  gameRunning = true;
  currentGameType = gameType;
  console.log(`🎮 Starting ${gameType} game - gameRunning: ${gameRunning}`);
}

export function stopGame(): void {
    gameRunning = false;
    currentGameType = null;
      console.log(`🛑 Stopping game - gameRunning: ${gameRunning}`);
}

export function isGameRunning(): boolean {
  return (gameRunning);
}

document.addEventListener("DOMContentLoaded", function() {
    resetInputs();
});

function resetInputs(): void {
    const player1Input = document.getElementById("player1Input") as HTMLInputElement;
    const player2Input = document.getElementById("player2Input") as HTMLInputElement;
    const player3Input = document.getElementById("player3Input") as HTMLInputElement;
    const player4Input = document.getElementById("player4Input") as HTMLInputElement;

    // Reset the values of the input fields
    player1Input.value = "";
    player2Input.value = "";
    player3Input.value = "";
    player4Input.value = "";
}