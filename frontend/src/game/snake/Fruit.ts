import { FONT, TILE_SIZE, TILES_X, TILES_Y } from "../settings.js";
import { ThemeManager } from "../ThemeManager.js"; //testing thememamager
import { Snake } from "./Snake.js";

export class Fruit {
	positionX : number = 0;
	positionY : number = 0;
	private themeManager: ThemeManager; //testing thememamager

	constructor(private ctx: CanvasRenderingContext2D, snakeA: Snake, snakeB: Snake) {

		this.themeManager = ThemeManager.getInstance(); //tetsting thememanager

		const getRandomInt = (min: number, max: number) => {
			return Math.floor(Math.random() * (max - min) + min);		
		};	// [min, max)

		do {
			this.positionX = getRandomInt(0, TILES_X);
			this.positionY = getRandomInt(0, TILES_Y);
		} while (
			snakeA.bodies.some(
				body => body.positionX === this.positionX
				&& body.positionY === this.positionY
			) || 
			snakeB.bodies.some(
				body => body.positionX === this.positionX
				&& body.positionY === this.positionY
			)
		)
	}

	draw() {
		this.ctx.textAlign = 'center';
		this.ctx.textBaseline = 'middle';
		this.ctx.font = `30px ${FONT}`;

		const fruitEmoji = this.themeManager.getSnakeFruit();

		this.ctx.fillText(
			// '🍎',  //commenting out this for now
			fruitEmoji,
			this.positionX * TILE_SIZE + TILE_SIZE/2,
			this.positionY * TILE_SIZE + TILE_SIZE/2
		);
	}
}