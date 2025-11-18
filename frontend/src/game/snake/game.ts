import { SnakeGameEngine } from './GameEngine.js';
import { SnakeA, SnakeB } from './Snake.js';
import { ThemeManager } from '../ThemeManager.js';//testing theme manager

export async function runSnakeTournament(ctx: CanvasRenderingContext2D, players: string[], isGameRunning: ()=>boolean) {
//testing my code
	const themeManager = ThemeManager.getInstance();
	const themes = themeManager.getThemes();

	const colours = themes.snakeRedWhite ? {
		[players[0]]: 'blue',     
		[players[1]]: 'yellow',
		[players[2]]: 'orange',
		[players[3]]: 'purple',
	} : {
		[players[0]]: 'red',    //this is the default color
		[players[1]]: 'yellow',
		[players[2]]: 'orange',
		[players[3]]: 'purple',
	};
	
	let game;

	//round 1

	let roundOneWinner = '';

	do {
		if (!isGameRunning()){
			console.log("Snake tournament stopped by user");
			return'';
		}
		game = new SnakeGameEngine(ctx, isGameRunning);
		game.playerA = new SnakeA(ctx, colours[players[0]]);
		game.playerB = new SnakeB(ctx, colours[players[1]]);
		roundOneWinner = await game.start(players[0], players[1]);
	} while (roundOneWinner === '' && isGameRunning());

	if (!isGameRunning()){
		console.log("Snake tournament stopped by user");
		return '';
	}
	
	//round 2
	let roundTwoWinner = '';
	do {
		if (!isGameRunning()){
			console.log("Snake tournament stopped by user");
			return'';
		}
		game = new SnakeGameEngine(ctx, isGameRunning);
		game.playerA = new SnakeA(ctx, colours[players[2]]);
		game.playerB = new SnakeB(ctx, colours[players[3]]);
		roundTwoWinner = await game.start(players[2], players[3]);
	} while (roundTwoWinner === '' && isGameRunning());

	if (!isGameRunning()){
		console.log("Snake tournament stopped by user");
		return '';
	}

	//lastround
	
	let finalWinner;
	do {
		if (!isGameRunning()){
			console.log("Snake tournament stopped by user");
			return'';
		}
		game = new SnakeGameEngine(ctx, isGameRunning);
		game.playerA = new SnakeA(ctx, colours[roundOneWinner]);
		game.playerB = new SnakeB(ctx, colours[roundTwoWinner]);
		finalWinner = await game.start(roundOneWinner, roundTwoWinner);
	} while (finalWinner === '' && isGameRunning());
	

	if(finalWinner && finalWinner !== '' && isGameRunning()){
		 if (typeof window !== 'undefined' && (window as any).showGithubLoginModal) {
            (window as any).showGithubLoginModal(finalWinner, 'Tournament Winner', 'Snake Tournament');
        }
	}

	return finalWinner;
}