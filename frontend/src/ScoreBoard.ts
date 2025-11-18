// Get modal elements with proper type annotations
const openModalBtn = document.getElementById('scoreBoardBtn') as HTMLButtonElement;
const closeModalBtn = document.getElementById('closeScoreBoardBtn') as HTMLButtonElement;
const modal = document.getElementById('ScoreBoardmodal') as HTMLDivElement;
const game_modal = document.getElementById('game') as HTMLDivElement;



// Safety check (optional but good for TypeScript strict mode)
if (openModalBtn && closeModalBtn && modal && game_modal) {
  openModalBtn.addEventListener('click', () => {
    loadLeaderboards();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    game_modal.classList.add('hidden')
  });

  closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('flex');
    modal.classList.add('hidden');
    game_modal.classList.remove('hidden')

  });

}

interface PlayerGames {
  username: string;
  games: number;
}

interface PlayerWins {
  username: string;  // changed from name to username
  wins: number;
}

const playedList = document.getElementById('most-played-list') as HTMLUListElement | null;
const winsList = document.getElementById('most-wins-list') as HTMLUListElement | null;

async function loadLeaderboards(): Promise<void> {
  if (!playedList || !winsList) {
    console.error('Leaderboard list elements not found');
    return;
  }

  try {
    // Fetch most played players
  const playedResponse = await fetch('/game/mostplay');
  if (!playedResponse.ok) throw new Error('Failed to fetch most played data');
  const mostPlayedData: { topUsers: PlayerGames[] } = await playedResponse.json();

  const winsResponse = await fetch('/blockchain/topWinners/5');
  if (!winsResponse.ok) throw new Error('Failed to fetch most wins data');
  const mostWinsData: { topUsers: PlayerWins[] } = await winsResponse.json();

playedList.innerHTML = '';
mostPlayedData.topUsers.forEach(player => {

  const li = document.createElement('li');
  li.className = "flex justify-between py-1 border-b border-gray-200";

  const name = document.createElement('span');
  name.className = "font-semibold";
  name.textContent = player.username; // SAFE

  const games = document.createElement('span');
  games.className = "text-gray-600 italic";
  games.textContent = `${player.games} games`; // SAFE

  li.appendChild(name);
  li.appendChild(games);
  playedList.appendChild(li);
  // playedList.innerHTML += `
  //   <li class="flex justify-between py-1 border-b border-gray-200">
  //     <span class="font-semibold">${player.username}</span>
  //     <span class="text-gray-600 italic">${player.games} games</span>
  //   </li>`;
});

winsList.innerHTML = '';
mostWinsData.topUsers.forEach(player => {

  const li = document.createElement('li');
  li.className = "flex justify-between py-1 border-b border-gray-200";

  const name = document.createElement('span');
  name.className = "font-semibold";
  name.textContent = player.username; // SAFE

  const games = document.createElement('span');
  games.className = "text-gray-600 italic";
  games.textContent = `${player.wins} wins`; // SAFE

  li.appendChild(name);
  li.appendChild(games);
  winsList.appendChild(li);
  // winsList.innerHTML += `
  //   <li class="flex justify-between py-1 border-b border-gray-200">
  //     <span class="font-semibold">${player.username}</span>
  //     <span class="text-gray-600 italic">${player.wins} wins</span>
  //   </li>`;
});
   


// playedList.innerHTML = '';
// mostPlayedData.topUsers.forEach(player => {
//   playedList.innerHTML += `<li><span class="font-semibold">${player.username}</span> – ${player.wins} games</li>`;
// });

// winsList.innerHTML = '';
// mostWinsData.topUsers.forEach(player => {
//   winsList.innerHTML += `<li><span class="font-semibold">${player.username}</span> – ${player.wins} wins</li>`;
// });

  } catch (error) {
    console.error('Error loading leaderboards:', error);
    playedList.innerHTML = '<li>Error loading data</li>';
    winsList.innerHTML = '<li>Error loading data</li>';
  }
}

window.addEventListener('DOMContentLoaded', loadLeaderboards);
