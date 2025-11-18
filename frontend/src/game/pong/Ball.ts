import { BALL_MAX_SPEED, BALL_RADIUS, BALL_START_SPEED, BOARD_HEIGHT, BOARD_WIDTH, LEFT_GOAL_X, PADDLE_WIDTH, RIGHT_GOAL_X } from '../settings.js';
import { ThemeManager } from '../ThemeManager.js'; //this is my test
import { Paddle } from './Paddle.js';

export class Ball {
	public centerX: number = 0;
	public centerY: number = 0;
	public speedX: number = 0;
	public speedY: number = 0;
	// private color: string = 'white'; // commenting out for now

	private themeManager: ThemeManager;
	constructor(private ctx: CanvasRenderingContext2D) {
		this.themeManager = ThemeManager.getInstance(); //this is my test
		this.resetPosition();
	}
	
	// ball starts in the center with a random direction
	resetPosition() {
		const getRandomFloat = (min: number, max: number) => {
			return Math.random() * (max - min) + min;
		};
		this.centerX = BOARD_WIDTH/2;
		this.centerY = BOARD_HEIGHT/2;
		let angleRadians = getRandomFloat(-Math.PI / 4, Math.PI / 4);
		let direction = getRandomFloat(-1, 1) <= 0 ? -1 : 1;

		const speedMultiplier = this.themeManager.getPongSpeedMultiplier(); //my test
		// this.speedX = BALL_START_SPEED * Math.cos(angleRadians) * direction; //comment out for now
		this.speedX = BALL_START_SPEED * Math.cos(angleRadians) * direction * speedMultiplier;
		this.speedY = BALL_START_SPEED * Math.sin(angleRadians) * speedMultiplier;
	}

	draw() {
		this.ctx.beginPath();
		this.ctx.arc(this.centerX, this.centerY, BALL_RADIUS, 0, 2 * Math.PI);
		// this.ctx.fillStyle = this.color; //comment out for now
		this.ctx.fillStyle = this.themeManager.getPongBallColor();
		this.ctx.fill();

		//testing this stroke for better visibillity
		this.ctx.strokeStyle = 'black';
		this.ctx.lineWidth = 1;
		this.ctx.stroke();	
		//end of test
	}

	move(players: Set<Paddle>) {
		const nextX = this.centerX + this.speedX;
		const nextY = this.centerY + this.speedY;

		const checkPaddleCollision = (side: 'left' | 'right') => {
			return [...players].some(
				player => player.side === side && player.checkCollisionWithBall(nextY)
			);
		};

		// bounce top & bottom
		if (nextY - BALL_RADIUS <= 0 || nextY + BALL_RADIUS >= BOARD_HEIGHT) {
			this.speedY *= -1;
			this.increaseSpeed();
		}

		// bounce left
		if (this.speedX < 0 
			&& nextX - BALL_RADIUS <= LEFT_GOAL_X
			&& nextX - BALL_RADIUS >= LEFT_GOAL_X - PADDLE_WIDTH
			&& checkPaddleCollision('left')
		) {
			this.speedX *= -1;
			this.increaseSpeed();
		}
		
		// bounce right
		if (this.speedX > 0
			&& nextX + BALL_RADIUS >= RIGHT_GOAL_X
			&& nextX + BALL_RADIUS <= RIGHT_GOAL_X + PADDLE_WIDTH
			&& checkPaddleCollision('right')
		) {
			this.speedX *= -1;
			this.increaseSpeed();
		}

		// move
		this.centerX += this.speedX;
		this.centerY += this.speedY;
	}

	private increaseSpeed() {

		//testing my code
		const speedMultiplier = this.themeManager.getPongSpeedMultiplier();
		const maxSpeed = BALL_MAX_SPEED * speedMultiplier;		
		this.speedX = Math.min(maxSpeed, this.speedX * 1.01);
		this.speedY = Math.min(maxSpeed, this.speedY * 1.01);
		// this.speedX = Math.min(BALL_MAX_SPEED, this.speedX * 1.01);
		// this.speedY = Math.min(BALL_MAX_SPEED, this.speedY * 1.01);
		//end of test
	}

	checkWin(): 'left-win' | 'right-win' | undefined {
		if (this.centerX + BALL_RADIUS < 0) {
			return 'right-win';
		} else if (this.centerX - BALL_RADIUS > BOARD_WIDTH) {
			return 'left-win';
		} else {
			return undefined;
		}
	}
}
