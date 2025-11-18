import { stopGame, currentGameType, isGameRunning } from "./gameState.js";

interface RouteState {
    path: string;
    [key: string]: any;
}

type RouteHandler = () => void;

class Router {
    private routes: Map <string, RouteHandler>;
    private currentState: RouteState | null;

    constructor() {
        console.log("rotuer constructor called")
        this.routes = new Map();
        this.currentState = null;
        this.init();
    }
//
    public setupRoutes(): void{
        this.routes.set('/', ()=>this.navigateToHome());//done
        this.routes.set('/pong', ()=>this.navigateToPong());//done
        this.routes.set('/pong/single-player', ()=>this.navigateToPongSinglePlayer());//done
        this.routes.set('/pong/single-player/register', ()=>this.navigateToPongSinglePlayerRegister());//done
        this.routes.set('/pong/single-player/ready', ()=>this.navigateToPongSinglePlayerReady());//done
        this.routes.set('/pong/2v2', ()=>this.navigateToPong2v2());
        this.routes.set('/pong/2v2/team-a', ()=>this.navigateToPong2v2TeamA());//done
        this.routes.set('/pong/2v2/team-b', ()=>this.navigateToPong2v2TeamB());//done
        this.routes.set('/pong/2v2/ready', ()=>this.navigateToPong2v2Ready());//done
        this.routes.set('/pong/tournament', ()=>this.navigateToPongTournament());//done
        this.routes.set('/pong/tournament/player-1', ()=>this.navigateToPongTournamentPlayer1());//done
        this.routes.set('/pong/tournament/player-2', ()=>this.navigateToPongTournamentPlayer2());//done
        this.routes.set('/pong/tournament/player-3', ()=>this.navigateToPongTournamentPlayer3());//done
        this.routes.set('/pong/tournament/player-4', ()=>this.navigateToPongTournamentPlayer4());//done
        this.routes.set('/pong/tournament/ready', ()=>this.navigateToPongTournamentReady());//done
        this.routes.set('/snake', ()=>this.navigateToSnake());//done
        this.routes.set('/snake/tournament', ()=>this.navigateToSnakeTournament());//done
        this.routes.set('/snake/tournament/player-1', ()=>this.navigateToSnakeTournamentPlayer1());
        this.routes.set('/snake/tournament/player-2', ()=>this.navigateToSnakeTournamentPlayer2());
        this.routes.set('/snake/tournament/player-3', ()=>this.navigateToSnakeTournamentPlayer3());
        this.routes.set('/snake/tournament/player-4', ()=>this.navigateToSnakeTournamentPlayer4());
        this.routes.set('/snake/tournament/ready', ()=>this.navigateToSnakeTournamentReady());
    }



    private init(): void{
        console.log("init Called")
        window.addEventListener('popstate', (event: PopStateEvent) => {
            console.log("popstate event triggered");
            this.handlePopState(event);
        });
        this.setInitialState();
    }
    private handlePopState(event: PopStateEvent): void {
        this.handleGameState();
        if (event.state){
            this.currentState = event.state as RouteState;
            this.executeRoute(event.state.path);
        } else {
            this.executeRoute('/');
        }
    }
    private executeRoute(path: string): void {
        const handler = this.routes.get(path);
        if(handler) {
            handler();
        }else{
            this.navigateToHome();
        }
    }
    private navigateToSnakeTournament(): void {
        this.handleGameState();// check and stop game test
        this.showSnakeModal();
        this.showSnakeTournamentStepper();
        this.showSnakeTournamentPlayer1();
    }
    private showSnakeTournamentPlayer1(): void {
        this.navigateSnakeTournamentPlayer(1);
    }

    private navigateToSnakeTournamentPlayer1(): void {
        this.handleGameState();// check and stop game test
        this.navigateSnakeTournamentPlayer(1);
    }

    private navigateToSnakeTournamentPlayer2(): void {
        this.handleGameState();// check and stop game test

        this.navigateSnakeTournamentPlayer(2);
    }

    private navigateToSnakeTournamentPlayer3(): void {
        this.handleGameState();// check and stop game test
        this.navigateSnakeTournamentPlayer(3);
    }

    private navigateToSnakeTournamentPlayer4(): void {
        this.handleGameState();// check and stop game test

        this.navigateSnakeTournamentPlayer(4);
    }

    private navigateToSnakeTournamentReady(): void {
        this.handleGameState();// check and stop game test

        this.navigateSnakeTournamentPlayer(5);
    }
    private navigateSnakeTournamentPlayer(stepNumber: number): void {
        this.handleGameState();// check and stop game test
        this.showSnakeModal();
        this.showSnakeTournamentStepper();
        
        for (let i = 1; i <= 5; i++) {
            const stepElement = document.getElementById(`snakeTournamentStep${i}Content`);
            if (stepElement) {
                stepElement.classList.add('hidden');
            }
        }
        
        const targetStep = document.getElementById(`snakeTournamentStep${stepNumber}Content`);
        if (targetStep) {
            targetStep.classList.remove('hidden');
        }
        this.updateStepperIcons('snake-tournament', stepNumber);
    }
    private showSnakeTournamentStepper(): void{
        const gameModeSelection = document.getElementById('snakeGameModeSelection');
        const tournamentStepper = document.getElementById('snakeTournamentStepper');
        
        if (gameModeSelection){ 
            gameModeSelection.classList.add('hidden');
        }
        if (tournamentStepper){ 
            tournamentStepper.classList.remove('hidden');
        }
    }
    
    private navigateToSnake(): void {
        this.closeAllModals();
        this.showSnakeModal();
        this.showSnakeGameModeSelection();
    }
    private showSnakeModal(): void {
        const snakeModal = document.getElementById('snakeModal');
        const gameSelection = document.getElementById('game');
        
        if (snakeModal) {
            snakeModal.classList.remove('hidden');
        }
        if (gameSelection) {
            gameSelection.classList.add('hidden');
        }
    }
    private showSnakeGameModeSelection(): void {
        const tournamentStepper = document.getElementById('snakeTournamentStepper');
        const gameModeSelection = document.getElementById('snakeGameModeSelection');
        
        if (tournamentStepper){ 
            tournamentStepper.classList.add('hidden');
        }
        if (gameModeSelection){ 
            gameModeSelection.classList.remove('hidden');
        }
    }
    private navigateToHome(): void{
        this.handleGameState();// check and stop game test

        //close all moda;s
        this.closeAllModals();

        //show game selectiion
        this.showGameSelection();
    }
    private navigateToPong(): void{
        this.closeAllModals();
        this.showPongModal();
        this.showPongGameModeSelection();
    }
    private navigateToPongSinglePlayer():void{
        this.showPongModal();
        this.showPongSinglePlayerStepper();
        this.showPongSinglePlayerStep1();
    }
    private navigateToPongSinglePlayerRegister():void{
        this.showPongModal();
        this.showPongSinglePlayerStepper();
        this.showPongSinglePlayerStep1();
    }
    private navigateToPongSinglePlayerReady(): void {
        this.showPongModal();
        this.showPongSinglePlayerStepper();
        this.showPongSinglePlayerStep2();
    }
    private navigateToPong2v2(): void{
        this.showPongModal();
        this.showPong2v2Stepper();
        this.showPong2v2TeamA();    
    }
    private navigateToPong2v2TeamA(): void {
        this.showPongModal();
        this.showPong2v2Stepper();
        this.showPong2v2TeamA();
    }

    private navigateToPong2v2TeamB(): void {
        this.showPongModal();
        this.showPong2v2Stepper();
        this.showPong2v2TeamB();
    }
    private navigateToPong2v2Ready(): void {
        this.showPongModal();
        this.showPong2v2Stepper();
        this.showPong2v2Ready();
    }
    private navigateToPongTournament():void{
        this.showPongModal();
        this.showPongTournamentStepper();
        this.navigateTournamentPlayer(1);
    }
    private navigateTournamentPlayer(stepNumber: number): void {
        this.showPongModal();
        this.showPongTournamentStepper();
        //need to complete code to hide all tournament steps
        for(let i = 1; i <= 5;i++){
            const stepElement = document.getElementById(`tournamentStep${i}Content`);
            if(stepElement){
                stepElement.classList.add('hidden');
            }
        }

        //need to build logic to show show requested steps
        const targetStep = document.getElementById(`tournamentStep${stepNumber}Content`);
        if (targetStep) {
            targetStep.classList.remove('hidden');
        }
        
         this.updateStepperIcons('tournament', stepNumber);
    }
    private navigateToPongTournamentPlayer1(): void {
        this.navigateTournamentPlayer(1);
    }
    private navigateToPongTournamentPlayer2(): void {
        this.navigateTournamentPlayer(2);
    }

    private navigateToPongTournamentPlayer3(): void {
        this.navigateTournamentPlayer(3);
    }

    private navigateToPongTournamentPlayer4(): void {
        this.navigateTournamentPlayer(4);
    }
    private navigateToPongTournamentReady(): void {
        this.navigateTournamentPlayer(5);
    }
    private showPongGameModeSelection(): void {
        // Hide all stepper sections
        const elements = [
            'singlePlayerStepper',
            'twoVersusTwoStepper', 
            'tournamentStepper'
        ];
        
        elements.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.classList.add('hidden');
            }
        });
        
        const gameModeSelection = document.getElementById('gameModeSelection');
        if (gameModeSelection) {
            gameModeSelection.classList.remove('hidden');
        }
    }

    private showPongTournamentStepper(): void {
        const gameModeSelection = document.getElementById('gameModeSelection');
        const singlePlayer = document.getElementById('singlePlayerStepper');
        const twoVsTwo = document.getElementById('twoVersusTwoStepper');
        const tournament = document.getElementById('tournamentStepper');
        
        if (gameModeSelection) {
            gameModeSelection.classList.add('hidden');
        }
        if (singlePlayer) {
            singlePlayer.classList.add('hidden');
        }
        if (twoVsTwo) {
            twoVsTwo.classList.add('hidden');
        }
        if (tournament) {
            tournament.classList.remove('hidden');
        }
    }
    private showPong2v2Stepper():void{
        const gameModeSelection = document.getElementById('gameModeSelection');
        const singlePlayer = document.getElementById('singlePlayerStepper');
        const tournament = document.getElementById('tournamentStepper');
        const twoVsTwo = document.getElementById('twoVersusTwoStepper');

        if(gameModeSelection){
            gameModeSelection.classList.add('hidden');
        }
        if(singlePlayer){
           singlePlayer.classList.add('hidden');
        }
        if(tournament){
            tournament.classList.add('hidden');
        }
        if(twoVsTwo){
            twoVsTwo.classList.remove('hidden');
        }
    }
    private showPong2v2TeamA(): void {
        const teamA = document.getElementById('teamAcontent');
        const teamB = document.getElementById('teamBcontent');
        const ready = document.getElementById('start2V2content');
        
        if (teamA){ 
            teamA.classList.remove('hidden');
        }
        if (teamB) {
            teamB.classList.add('hidden');
        }
        if (ready) {
            ready.classList.add('hidden');
        }
        this.updateStepperIcons('2v2', 1);
    }
    private showPong2v2TeamB(): void {
        const teamA = document.getElementById('teamAcontent');
        const teamB = document.getElementById('teamBcontent');
        const ready = document.getElementById('start2V2content');
        
        if (teamA) {
            teamA.classList.add('hidden');
        }
        if (teamB) {
            teamB.classList.remove('hidden');
        }
        if (ready) {
            ready.classList.add('hidden');
        }
        this.updateStepperIcons('2v2', 2);
    }
    private showPong2v2Ready(): void {
        const teamA = document.getElementById('teamAcontent');
        const teamB = document.getElementById('teamBcontent');
        const ready = document.getElementById('start2V2content');
        
        if (teamA) {
            teamA.classList.add('hidden');
        }
        if (teamB) {
            teamB.classList.add('hidden');
        }
        if (ready) {
            ready.classList.remove('hidden');
        }
        this.updateStepperIcons('2v2', 3);
    }

    private showPongSinglePlayerStepper():void{
        const gameModeSelection = document.getElementById('gameModeSelection');
        const singlePlayer = document.getElementById('singlePlayerStepper');
        const twoVsTwo = document.getElementById('twoVersusTwoStepper');
        const tournament = document.getElementById('tournamentStepper');
        
        if (gameModeSelection){
            gameModeSelection.classList.add('hidden');
        } 
        if (twoVsTwo) {
            twoVsTwo.classList.add('hidden');
        }
        if (tournament){ 
            tournament.classList.add('hidden');

        }
        if (singlePlayer) {
            singlePlayer.classList.remove('hidden');
        }
    }
    private showPongSinglePlayerStep1(): void {
        const step1 = document.getElementById('step1Content');
        const step2 = document.getElementById('step2Content');
        
        if (step1){ 
            step1.classList.remove('hidden');
        }
        if (step2){ 
            step2.classList.add('hidden');
        }
        this.updateStepperIcons('single-player', 1); 
    }
    private showPongSinglePlayerStep2():void{
        const step1 = document.getElementById('step1Content');
        const step2 = document.getElementById('step2Content');
        if(step1){
            step1.classList.add('hidden');
        }
        if(step2){
            step2.classList.remove('hidden');
        }
        this.updateStepperIcons('single-player', 2);
    }
    private updateStepperIcons(stepperType: string, currentStep: number): void{
        let iconPrefix = '';
        let maxSteps = 0;

        switch (stepperType){
            case 'single-player':
                iconPrefix = 'step';
                maxSteps = 2;
                break;
            case '2v2':
                iconPrefix = 'team';
                maxSteps = 3;
                break;

            case 'tournament':
                iconPrefix = 'tournament';
                maxSteps = 5;
                 break;
            case 'snake-tournament':
                iconPrefix = 'snakeTournament';
                maxSteps = 5;
                break;
        } 
        for (let i = 1; i <= maxSteps; i++){
            const icon = document.getElementById(`${iconPrefix}${i}Icon`);
            if(icon){
                if(i <= currentStep){
                    icon.classList.remove('bg-gray-300', 'text-gray-600');
                    // icon.classList.add('bg-yellow-500', 'text-black');
                    icon.classList.add('bg-green-500', 'text-white'); //my debug test

                }else{
                    icon.classList.remove('bg-yellow-500', 'text-black');
                    icon.classList.add('bg-gray-300', 'text-gray-600');                }
            }
        }
    }
    private showPongModal():void{
        const pongModal = document.getElementById('pongModal');
        const gameSelection = document.getElementById('game');
        if(pongModal){
            pongModal.classList.remove('hidden');
        }
        if (gameSelection){
            gameSelection.classList.add('hidden');
        }
    }
    private closeAllModals(): void {
        const pongModal = document.getElementById('pongModal');
        const snakeModal = document.getElementById('snakeModal');
        const gameSelection = document.getElementById('game');

        if (pongModal){
            pongModal.classList.add('hidden');
        }
        if (snakeModal){
            snakeModal.classList.add('hidden');
        }
        if (gameSelection){
            gameSelection.classList.remove('hidden');
        }
    }
    private showGameSelection():void{
        const gameSelection = document.getElementById('game');
        if(gameSelection){
            gameSelection.classList.remove('hidden');
        }
    }
    private setInitialState(): void{
        const currentPath = window.location.pathname;
        const hasOAuthParams = window.location.search.includes('email=');

        //we will preserve state when we are returning from OAUth
        if (hasOAuthParams){
            console.log('oAuth detected - preserving current state');
            return;
        }
        //////////////////////////////////////////////////////////////////////////////////////////////////////////////////
        //EUGENE, this is a bandaid solution to prevent page from breaking when when path contains /ready and game is NOT running
        if(currentPath.includes('/ready') && !isGameRunning()){
            console.log("page refreshed during tournament, redirecting to home");
            this.replaceTo('/',{},'ft_transcendance');
            return;
        }
        //////////////////////////////////////////////////////////////////////////////////////////////////////////////////
        if (currentPath === '/' || currentPath === ''){
            //replace to will load home pate
            //i must impolement this later
            this.replaceTo('/', {}, 'ft_transcendance');

        } else {
            this.executeRoute(currentPath);
        }
    }

    private handleGameState(): void {
        const githubLoginModal = document.getElementById('githubLoginModal');
        if (githubLoginModal && !githubLoginModal.classList.contains('hidden')){
            console.log('Github modal is open - preserving game state');
            return;
        }
        if (isGameRunning() || currentGameType !== null){    
            console.log("Debug isGameRUnning(): ", isGameRunning());
            console.log("Debug currentGameType(): ", currentGameType);
            if(currentGameType === 'pong'){
                this.killPongGame();
            } else if (currentGameType === 'snake'){
                this.killSnakeGame();
            }
        }else{
            console.log("NO game running or not detected! :(");
        }
    }
    private killPongGame():void{
        stopGame();
        const gameCanvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
        if(gameCanvas){
            const ctx = gameCanvas.getContext('2d');
            if(ctx){
                ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height)
            }
            gameCanvas.classList.add('hidden');
        }
    }
     private killSnakeGame():void{
        stopGame();
        const snakeCanvas = document.getElementById('snakeCanvas') as HTMLCanvasElement;
        if(snakeCanvas){
            const ctx = snakeCanvas.getContext('2d');
            if(ctx){
                ctx.clearRect(0, 0, snakeCanvas.width, snakeCanvas.height)
            }
            snakeCanvas.classList.add('hidden');
        }
    }
    public goHome():void{
        this.navigateTo('/', {}, 'ft_transcendance');
    }
    public goToPong(): void {
        this.navigateTo('/pong', {}, 'Pong Game - ft_transcendance');
    }

    public goToSnake(): void {
        this.navigateTo('/snake', {}, 'Snake Game - ft_transcendance');
    }

    public goBack(): void {
        history.back();
    }

        public goToPongSinglePlayer(): void {
        this.navigateTo('/pong/single-player', {}, 'Single Player - ft_transcendance');
    }

    public goToPong2v2(): void {
        this.navigateTo('/pong/2v2', {}, '2 vs 2 - ft_transcendance');
    }

    public goToPongTournament(): void {
        this.navigateTo('/pong/tournament', {}, 'Tournament - ft_transcendance');
    }

    public goToSnakeTournament(): void {
        this.navigateTo('/snake/tournament', {}, 'Snake Tournament - ft_transcendance');
    }
    public navigateTo(path: string, state: Partial<RouteState> = {}, title: string = '' ): void{
        this.currentState = {path, ...state};
        history.pushState(this.currentState, title, path);
        this.executeRoute(path);
    }
    public replaceTo(path: string, state: Partial<RouteState> = {}, title: string = ''): void {
        this.currentState = { path, ...state };
        history.replaceState(this.currentState, title, path);
        this.executeRoute(path);
    }
}
const router = new Router();
router.setupRoutes();

export default router;