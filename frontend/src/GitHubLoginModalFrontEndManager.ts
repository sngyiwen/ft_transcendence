interface TournamentState {
  modalOpen: boolean;
  winner: string;
  score: string | number;
  gameType: string;
}

let jwtToken: string | null = null;
let userEmail: string | null = null;
let winnername :string | null = null;
let currentTournamentState: TournamentState | null = null;


(window as any).showGithubLoginModal = function(winner: string, score: string | number, gameType: string = 'Tournament'){
  console.log('Tournament completed:', {winner, score, gameType});

  currentTournamentState = {
    modalOpen: true,
    winner,
    score,
    gameType
  };

  const winnerNameEl = document.getElementById('winnerName');
  const finalScoreEL = document.getElementById('finalScore');

  if (winnerNameEl)
    winnerNameEl.textContent = winner;
  if (finalScoreEL)
    finalScoreEL.textContent = score.toString();

  const githubLoginStep = document.getElementById('githubLoginStep')
  const twofaContainer = document.getElementById('twofa-container');
  const loginResult = document.getElementById('login-result');
  
  if(githubLoginStep)
    githubLoginStep.classList.remove('hidden');
  if(twofaContainer)
    twofaContainer.classList.add('hidden');
  if(loginResult)
    loginResult.classList.add('hidden');

  const modal = document.getElementById('githubLoginModal');
  if(modal)
    modal.classList.remove('hidden');
};

function storeTournamentState(): string {
  if(currentTournamentState){
    return JSON.stringify(currentTournamentState);
  }
  return JSON.stringify({ modalOpen: false, winner: '', score: 0, gameType: 'Tournament' });
};

function restoreTournamentState(tournamentStateJson: string){
  try {
    const state: TournamentState = JSON.parse(decodeURIComponent(tournamentStateJson));
    
    if (state.modalOpen) {
      currentTournamentState = state;

      const winnerNameEl = document.getElementById('winnerName');
      const finalScoreEL = document.getElementById('finalScore');

      if (winnerNameEl)
        winnerNameEl.textContent = state.winner;
      if (finalScoreEL)
        finalScoreEL.textContent = state.score.toString();
      const modal = document.getElementById('githubLoginModal');
      if (modal) 
        modal.classList.remove('hidden');
      console.log('Tournament state restored:', state);
    }
  } catch (e) {
    console.error('Failed to parse tournament state:', e);
  }
}

const closeBtn = document.getElementById('closeGithubLoginModal');
if (closeBtn){
  closeBtn.addEventListener('click', ()=>{
    const modal = document.getElementById('githubLoginModal')
    if(modal){
      modal.classList.add('hidden');
    }
  });
}

const skipBtn = document.getElementById('skip-login-btn');
if (skipBtn){
  skipBtn.addEventListener('click', ()=>{
    const modal = document.getElementById('githubLoginModal');
    if(modal){
      modal.classList.add('hidden');
    }
  });
}

//github-login-btn-text
// const githubLoginBtn = document.getElementById('github-login-btn');
const githubLoginBtn = document.getElementById('github-login-btn-text');
if (githubLoginBtn) {
  githubLoginBtn.addEventListener('click', () => {
    // console.log('GitHub login clicked (not implemented yet)');
    console.log("Redirecting to GitHub login...");
    // Kick off the OAuth flow
    // window.location.href = "/auth/login";
    const tournamentState = storeTournamentState();
    console.log("DEBUG - tournament state being sent: ", tournamentState);

    const loginUrl =  `/auth/login?tournament_state=${encodeURIComponent(tournamentState)}`;
    console.log("DEBUG - loginURL: ", loginUrl);
    window.location.href = loginUrl;
  });
// After OAuth, parse email from query
}

// let jwtToken: string | null = null;
// let userEmail: string | null = null;
// const twofaContainer = document.getElementById('twofa-container');
// const params = new URLSearchParams(window.location.search);
// const email = params.get('email');
// if (email) {
//   userEmail = email;
//   if (twofaContainer) {
//     twofaContainer.classList.add("block");
//     twofaContainer.classList.remove("hidden");
//     // twofaContainer.style.display = 'block';
//   } else {
//     console.log("twofa-container not found");
//   }
// }

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const email = params.get('email');
  const winner = params.get('winner');

  const tournamentState = params.get('tournament_state');
  if (winner)
  {winnername = winner;}
  if (email){
    userEmail = email;

    if (tournamentState) {
      restoreTournamentState(tournamentState);
    }

    const githubLoginStep = document.getElementById('githubLoginStep');
    const twofaContainer = document.getElementById('twofa-container');
    const codeInput = document.getElementById('code') as HTMLInputElement;

    if (githubLoginStep)
      githubLoginStep.classList.add('hidden');
    if (twofaContainer)
      twofaContainer.classList.remove('hidden');
    if (codeInput)
      codeInput.focus();
    console.log('2FA step shown for email:', email);
  }
});

// Verify 2FA
const verify2faBtn = document.getElementById('verify-2fa-btn') as HTMLButtonElement;
const codeInput = document.getElementById('code') as HTMLInputElement;
const loginResult = document.getElementById('login-result') as HTMLDivElement;
// const saveScoreBtn = document.getElementById('save-score-btn') as HTMLButtonElement;

verify2faBtn.addEventListener('click', async () => { 
    const code = codeInput.value;
  if (!code) return alert('Enter 2FA code');

  try {
    const res = await fetch('/auth/verify-2fa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: userEmail, code })
    });
    
    const data: { token?: string; error?: string } = await res.json();



// protected async  postWin(name: string, port: number): Promise<void> {
// 	// const res = await fetch(`http://localhost:${port}/win`, {
// 	const res = await fetch(`blockchain/win`, {

	
// 		method: 'POST',
// 		headers: {
// 			'Content-Type': 'application/json',
// 		},
// 		body: JSON.stringify({ username: name }),
// 	});
// 	if (!res.ok) {
// 		throw new Error(`Failed to post win for ${name}: ${res.statusText}`);
// 	}
// }


if(data.token){
  jwtToken = data.token;
  const twofaContainer = document.getElementById('twofa-container');
  if (twofaContainer) {
    twofaContainer.classList.add("hidden");
  }
  const  winnername_html=document.getElementById('winnerName');
  if (winnername_html) {
    winnername = winnername_html.textContent;
  }
  try {
    const saveRes = await fetch('blockchain/win', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + jwtToken
      },
      body: JSON.stringify({
        username: winnername  // Only send username as backend expects
      })
    });

    const saveData: { success?: boolean, error?: string } = await saveRes.json();

    if(saveRes.ok && saveData.success){
      loginResult.textContent = 'Login successful and win recorded!';
      loginResult.className = 'mt-4 p-3 rounded-lg bg-green-100 text-green-800';
      loginResult.classList.remove('hidden');

      setTimeout(() => {
        const modal = document.getElementById('githubLoginModal');
        if (modal)
          modal.classList.add('hidden');
      }, 3000);
    } else {
      loginResult.textContent = saveData.error || 'Failed to record win.';
      loginResult.className = 'mt-4 p-3 rounded-lg bg-red-100 text-red-800';
      loginResult.classList.remove('hidden');
    }
  } catch (error) {
    console.error('Error saving win:', error);
    loginResult.textContent = 'Network error. Please try again.';
    loginResult.className = 'mt-4 p-3 rounded-lg bg-red-100 text-red-800';
    loginResult.classList.remove('hidden');
  }
} else {
  loginResult.textContent = data.error || '2FA failed';
  loginResult.className = 'mt-4 p-3 rounded-lg bg-red-100 text-red-800';
  loginResult.classList.remove('hidden');
}
  }
catch (error) {
     console.error('2FA verification error:', error);
  }
})
  
//     if(data.token){
//         jwtToken = data.token;
//         const twofaContainer = document.getElementById('twofa-container');
//         if (twofaContainer){
//           twofaContainer.classList.add("hidden");
//         }

        

//         const saveRes = await fetch ('/auth/save-score', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': 'Bearer ' + jwtToken
//           },
//           body: JSON.stringify({
//             username: userEmail,
//             score: currentTournamentState?.score || 42,
//             winner: currentTournamentState?.winner || 'Unknown',
//             gameType: currentTournamentState?.gameType || 'Tournament'
//           })
//         });
        
//         const saveData: { status?: string } = await saveRes.json();

//         loginResult.textContent = 'Login successful and score posted!';
//         loginResult.className = 'mt-4 p-3 rounded-lg bg-green-100 text-green-800';
//         loginResult.classList.remove('hidden');
        
//         console.log("Score save response:", saveData.status);

//         setTimeout(() => {
//           const modal = document.getElementById('githubLoginModal');
//           if (modal)
//               modal.classList.add('hidden');
//         }, 3000);
//     }else {
//       loginResult.textContent = data.error || '2FA failed';
//       loginResult.className = 'mt-4 p-3 rounded-lg bg-red-100 text-red-800';
//       loginResult.classList.remove('hidden');
//     }
//   } catch (error) {
//     console.error('2FA verification error:', error);

//     loginResult.textContent = 'Network error. Please try again.';
//     loginResult.className = 'mt-4 p-3 rounded-lg bg-red-100 text-red-800';
//     loginResult.classList.remove('hidden');
//   }
// });

// Logout button
const logoutBtn = document.getElementById('logout-btn') as HTMLButtonElement;

logoutBtn.addEventListener('click', () => {
  jwtToken = null;
  userEmail = null;
  // currentTournamentState = null;

  console.log("loggout button clicked");
  const twofaContainer = document.getElementById('twofa-container');
  const githubLoginStep = document.getElementById('githubLoginStep');
  const loginResult = document.getElementById('login-result');
  
  if (twofaContainer)
    twofaContainer.classList.add('hidden');
  if(githubLoginStep)
    githubLoginStep.classList.remove('hidden');
  if (loginResult){
    loginResult.textContent = '';
    loginResult.classList.add('hidden');
  }
  //test
  const modal = document.getElementById('githubLoginModal');
  if (modal) {
    modal.classList.remove('hidden');
  }
  // {twofaContainer.style.display = 'none';}
  // loginResult.textContent = '';
  // saveScoreBtn.disabled = true;

  // window.location.href = '/auth/logout';
  console.log("modal reset for next use to login");
  window.open("https://github.com/logout", "_blank", "width=600,height=700");
});


//""" Done """
// let jwtToken: string | null = null;
// let userEmail: string | null = null;

// const loginBtn = document.getElementById('login-btn') as HTMLButtonElement;
// const logoutBtn = document.getElementById('logout-btn') as HTMLButtonElement;
// const twofaContainer = document.getElementById('twofa-container') as HTMLDivElement;
// const codeInput = document.getElementById('code') as HTMLInputElement;
// const verify2faBtn = document.getElementById('verify-2fa-btn') as HTMLButtonElement;
// const loginResult = document.getElementById('login-result') as HTMLDivElement;
// const saveScoreBtn = document.getElementById('save-score-btn') as HTMLButtonElement;
// const scoreResult = document.getElementById('score-result') as HTMLDivElement;

//""" Done """
// // // Login button → redirect to backend
// loginBtn.addEventListener('click', () => {
//   window.location.href = '/auth/login';
// });


// // Logout button
// logoutBtn.addEventListener('click', () => {
//   jwtToken = null;
//   userEmail = null;
//   twofaContainer.style.display = 'none';
//   loginResult.textContent = '';
//   saveScoreBtn.disabled = true;

//   window.location.href = '/auth/logout';
// });

// // After OAuth, parse email from query
// const params = new URLSearchParams(window.location.search);
// const email = params.get('email');
// if (email) {
//   userEmail = email;
//   twofaContainer.style.display = 'block';
// }

//""" Done """
// // Verify 2FA
// verify2faBtn.addEventListener('click', async () => {
//   const code = codeInput.value;
//   if (!code) return alert('Enter 2FA code');

//   // const res = await fetch('http://localhost:3003/verify-2fa', {
// const res = await fetch('/auth/verify-2fa', {

//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ email: userEmail, code })
//   });
//   const data: { token?: string; error?: string } = await res.json();

//   if (data.token) {
//     jwtToken = data.token;
//     loginResult.textContent = 'Login successful!';
//     saveScoreBtn.disabled = false;
//     twofaContainer.style.display = 'none';
//   } else {
//     loginResult.textContent = data.error || '2FA failed';
//   }
// });



// // Save Pong score
// saveScoreBtn.addEventListener('click', async () => {
//   if (!jwtToken) return alert('Login first!');
//   // const res = await fetch('http://localhost:3003/save-score', {
//   const res = await fetch('/auth/save-score', {

//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': 'Bearer ' + jwtToken
//     },
//     body: JSON.stringify({ username: userEmail, score: 42 })
//   });
//   const data: { status?: string } = await res.json();
//   scoreResult.textContent = data.status || 'Error';
// });



// // GitHub Login State Management
// let jwtToken: string | null = null;
// let userEmail: string | null = null;
// let currentWinner: string | null = null;
// let currentScore: string | number | null = null;
// let currentGameType: string | null = null;

// // Function to show GitHub login modal after tournament completion
// (window as any).showGithubLoginModal = function(winner: string, score: string | number, gameType: string = 'Tournament') {
//   console.log('Tournament completed:', { winner, score, gameType });
  
//   currentWinner = winner;
//   currentScore = score;
//   currentGameType = gameType;
  
//   // Update modal content
//   const winnerNameEl = document.getElementById('winnerName');
//   const finalScoreEl = document.getElementById('finalScore');
  
//   if (winnerNameEl) winnerNameEl.textContent = winner;
//   if (finalScoreEl) finalScoreEl.textContent = score.toString();
  
//   // Reset modal state
//   const githubLoginStep = document.getElementById('githubLoginStep');
//   const twofaContainer = document.getElementById('twofa-container');
//   const loginResult = document.getElementById('login-result');
  
//   if (githubLoginStep) githubLoginStep.style.display = 'block';
//   if (twofaContainer) twofaContainer.style.display = 'none';
//   if (loginResult) loginResult.style.display = 'none';
  
//   // Show modal
//   const modal = document.getElementById('githubLoginModal');
//   if (modal) modal.classList.remove('hidden');
// };

// // Close modal functionality
// const closeBtn = document.getElementById('closeGithubLoginModal');
// if (closeBtn) {
//   closeBtn.addEventListener('click', () => {
//     const modal = document.getElementById('githubLoginModal');
//     if (modal) modal.classList.add('hidden');
//   });
// }

// const skipBtn = document.getElementById('skip-login-btn');
// if (skipBtn) {
//   skipBtn.addEventListener('click', () => {
//     const modal = document.getElementById('githubLoginModal');
//     if (modal) modal.classList.add('hidden');
//   });
// }

// // GitHub login button - ADAPTED FROM frontend.ts
// const githubLoginBtn = document.getElementById('github-login-btn');
// if (githubLoginBtn) {
//   githubLoginBtn.addEventListener('click', () => {
//     // Redirect to backend OAuth endpoint (adapted from frontend.ts)
//     window.location.href = 'http://localhost:3003/login';
//   });
// }

// Check for OAuth callback - ADAPTED FROM frontend.ts
// const params = new URLSearchParams(window.location.search);
// const email = params.get('email');
// console.log('params is ', { params }, "email is ", email);
// console.log('currentWinner is ', { currentWinner });

// if (email) {
//   userEmail = email;
//   // If we have tournament data and are returning from OAuth
//   if (currentWinner) {
//     const modal = document.getElementById('githubLoginModal');
//     const githubLoginStep = document.getElementById('githubLoginStep');
//     const twofaContainer = document.getElementById('twofa-container');
    
//     if (modal) modal.classList.remove('hidden');
//     if (githubLoginStep) githubLoginStep.style.display = 'none';
//     if (twofaContainer) twofaContainer.style.display = 'block';
//   }
// }

// // 2FA verification - ADAPTED FROM frontend.ts
// const verify2faBtn = document.getElementById('verify-2fa-btn');
// if (verify2faBtn) {
//   verify2faBtn.addEventListener('click', async () => {
//     const twofaCodeInput = document.getElementById('twofa-code') as HTMLInputElement;
//     const code = twofaCodeInput?.value;
//     if (!code) {
//       showLoginResult('Please enter 2FA code', 'error');
//       return;
//     }

//     try {
//       // Same fetch logic as frontend.ts but adapted for modal
//       const response = await fetch('/auth/verify-2fa', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email: userEmail, code })
//       });
      
//       const data: { token?: string; error?: string } = await response.json();

//       if (data.token) {
//         jwtToken = data.token;
//         await saveScore(); // Auto-save score instead of enabling a button
//       } else {
//         showLoginResult(data.error || '2FA verification failed', 'error');
//       }
//     } catch (error) {
//       showLoginResult('Network error. Please try again.', 'error');
//     }
//   });
// }

// // Save score function - ADAPTED FROM frontend.ts
// async function saveScore(): Promise<void> {
//   if (!jwtToken || !currentWinner || currentScore === null) {
//     showLoginResult('Missing authentication or score data', 'error');
//     return;
//   }

//   try {
//     // Adapted from frontend.ts save score logic
//     const response = await fetch('/auth/save-score', {
//       method: 'POST',
//       headers: { 
//         'Content-Type': 'application/json',
//         'Authorization': 'Bearer ' + jwtToken
//       },
//       body: JSON.stringify({
//         username: currentWinner, // Use tournament winner instead of email
//         score: currentScore,
//         gameType: currentGameType,
//         email: userEmail
//       })
//     });

//     const data: { status?: string; error?: string } = await response.json();
    
//     if (response.ok) {
//       showLoginResult(`Victory saved! ${currentWinner}'s score is now on the leaderboard.`, 'success');
//       setTimeout(() => {
//         const modal = document.getElementById('githubLoginModal');
//         if (modal) modal.classList.add('hidden');
//       }, 3000);
//     } else {
//       showLoginResult(data.error || 'Failed to save score', 'error');
//     }
//   } catch (error) {
//     showLoginResult('Network error. Please try again.', 'error');
//   }
// }

// // Show login result message
// function showLoginResult(message: string, type: 'success' | 'error'): void {
//   const loginResult = document.getElementById('login-result');
//   if (loginResult) {
//     loginResult.textContent = message;
//     loginResult.className = `mt-4 p-3 rounded-lg ${type === 'success' ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'}`;
//     loginResult.style.display = 'block';
//   }
// }