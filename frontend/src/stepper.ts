import { selectGame } from "./game/menu.js";
import router from "./router.js" //this is my implementation
import { startGame, stopGame, currentGameType, isGameRunning } from "./gameState.js";

//implementing kill game loop methods

//global game state
// export let gameRunning = false;
// export let currentGameType: 'pong' | 'snake' | null = null;

// export function startGame(gameType: 'pong' | 'snake'): void {
//   gameRunning = true;
//   currentGameType = gameType;
//   console.log(`🎮 Starting ${gameType} game - gameRunning: ${gameRunning}`);
// }

// export function stopGame(): void {
//     gameRunning = false;
//     currentGameType = null;
//       console.log(`🛑 Stopping game - gameRunning: ${gameRunning}`);
// }

// export function isGameRunning(): boolean {
//   return (gameRunning);
// }

//shag balls i will now implement global name registry system so assholes can't hackl

interface RegistrationInfo{
  gameMode: string;
  playerIndex: number;
}

enum RegistrationModes{
  PONG_TOURNAMENT = 'pong-tournament',
  PONG_2V2 = 'pong-2v2',
  SNAKE_TOURNAMENT = 'snake-tournament',
}

class GlobalNameRegistry{
  private registeredNames: Map<string, RegistrationInfo>;
  public readonly registrationModes = RegistrationModes;

  constructor(){
    this.registeredNames = new Map<string, RegistrationInfo>();
  }

    public registerName(name: string, gameMode: string, playerIndex: number): boolean {
        const normalizedName: string = name.trim().toLowerCase();
        
        if (!normalizedName) {
            return false;
        }

        if (this.registeredNames.has(normalizedName)) {
            const existing: RegistrationInfo = this.registeredNames.get(normalizedName)!;
            
            if (existing.gameMode === gameMode && existing.playerIndex === playerIndex) {
                return true;
            }
            return false;
        }
        this.registeredNames.set(normalizedName, { gameMode, playerIndex });
        console.log(`Name registered: ${name} for ${gameMode} player ${playerIndex}`);
        return true;
    }

    public unregisterName(name: string, gameMode: string, playerIndex: number): boolean {
      const normalizedName: string = name.trim().toLowerCase();

      if (this.registeredNames.has(normalizedName)){
        const existing: RegistrationInfo = this.registeredNames.get(normalizedName)!;
          if(existing.gameMode === gameMode && existing.playerIndex === playerIndex){
            this.registeredNames.delete(normalizedName);
            console.log(`Name unregistered: ${name}`);
            return true;
          }
        }
        return false;
      }
    //implement isNameAvailable
    public isNameAvailable(name: string, gameMode: string, playerIndex: number): boolean {
    
      const normalizedName: string = name.trim().toLowerCase();

      if (!normalizedName){
        return false;
      }
      if(!this.registeredNames.has(normalizedName)){
        return true;
      }
      const existing:RegistrationInfo = this.registeredNames.get(normalizedName)!;
      return existing.gameMode === gameMode && existing.playerIndex === playerIndex;
    }

    public getNameOwner(name:string) : RegistrationInfo | null {
      const normalizedName: string = name.trim().toLowerCase();
      return this.registeredNames.get(normalizedName) || null;
    }

    

    // implement clear gameMode
    public clearGameMode(gameMode: string){
      const toDelete: string[] = [];

      for(const [name, registration] of this.registeredNames.entries()) {
        if(registration.gameMode === gameMode){
          toDelete.push(name);
        }
      }
      toDelete.forEach((name: string) => {
        this.registeredNames.delete(name);
      });
      console.log(`Cleared ${toDelete.length} names for ${gameMode}`);
    }

    public clearAll(): void{
      const count: number = this.registeredNames.size;
      this.registeredNames.clear();
      console.log(`cleared all ${count} registered names`);
    }
        //get all Riegistratio

    public getAllRegistrations(): Array<{name:string} & RegistrationInfo>{
      const result = [];

      for (const [name, info] of this.registeredNames.entries()) {
        result.push({
          name: name,
          gameMode:info.gameMode,
          playerIndex: info.playerIndex
        });      
      }
      return result;
    }
    public getGameModeCount(gameMode: string): number {
      let count: number = 0;
      for (const registration of this.registeredNames.values()){
        if (registration.gameMode === gameMode){
          count++;
        }
      }
      return count;
    }
  }

const globalNameRegistry: GlobalNameRegistry = new GlobalNameRegistry();


interface Player {
  name: string;
}

interface Team {
  player1: string;
  player2: string;
}

interface TournamentPlayers {
  player1: string;
  player2: string;
  player3: string;
  player4: string;
}

function getElementById<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id) as T;
  if (!element) {
    throw new Error(`Element with id "${id}" not found`);
  }
  return element;
}
// PONG GAME MANAGER
class SinglePlayerManager {
  private playerNameInput: HTMLInputElement;
  private registerBtn: HTMLButtonElement;
  private step1Content: HTMLElement;
  private step2Content: HTMLElement;
  private step1Icon: HTMLElement;
  private step2Icon: HTMLElement;
  private welcomePlayerName: HTMLElement;
  private startGameBtn: HTMLButtonElement;
  private gameCanvas: HTMLElement;

  constructor() {
    this.playerNameInput = getElementById<HTMLInputElement>("playerNameInput");
    this.registerBtn = getElementById<HTMLButtonElement>("registerBtn");
    this.step1Content = getElementById<HTMLElement>("step1Content");
    this.step2Content = getElementById<HTMLElement>("step2Content");
    this.step1Icon = getElementById<HTMLElement>("step1Icon");
    this.step2Icon = getElementById<HTMLElement>("step2Icon");
    this.welcomePlayerName = getElementById<HTMLElement>("welcomePlayerName");
    this.startGameBtn = getElementById<HTMLButtonElement>("startGameBtn");
    this.gameCanvas = getElementById<HTMLElement>("gameCanvas");

    this.initializeEventListeners();
  }
  private initializeEventListeners(): void {
    //this shit activates single player modal
    getElementById<HTMLButtonElement>("singlePlayerBtn").addEventListener(
      "click",
      () => {
        console.log("single player button clicked!");
        // getElementById<HTMLElement>("gameModeSelection").classList.add(
        //   "hidden"
        // );
        // getElementById<HTMLElement>("singlePlayerStepper").classList.remove(
        //   "hidden"
        // );
        router.navigateTo('/pong/single-player');
      }
    );

    //this will initialize the back button
    getElementById<HTMLButtonElement>("backToModes").addEventListener(
      "click",
      () => {
        console.log("single player BACK BUTTON clicked!");
        // getElementById<HTMLElement>("singlePlayerStepper").classList.add(
        //   "hidden"
        // );
        // getElementById<HTMLElement>("gameModeSelection").classList.remove(
        //   "hidden"
        // );
        router.navigateTo('/pong');
      }
    );

    //this is validation for player's name
    // this.playerNameInput.addEventListener("input", () => {
    //   const name: string = this.playerNameInput.value.trim();
    //   this.registerBtn.disabled = name.length === 0;
    // });

    this.playerNameInput.addEventListener("input", () => {
      const name: string = this.playerNameInput.value.trim();
      const isvalid = isValidUserName(this.playerNameInput.value);
      if (name.length === 0) {
        this.playerNameInput.classList.remove('border-red-500', 'border-green-500');
        this.registerBtn.disabled = true;
      } else if (!isvalid) {
        showUsernameError(this.playerNameInput, "Username cannot contain spaces");
        this.registerBtn.disabled = true;
      } else {
        showUsernameSuccess(this.playerNameInput);

        this.registerBtn.disabled = false;
      }
    });

    this.registerBtn.addEventListener("click", () => {
      const playerName: string = this.playerNameInput.value.trim();
      console.log("Registering player: ", playerName);
      if (playerName) {
        this.updateStepToCompleted(this.step1Icon);
        this.updateStepToActive(this.step2Icon);

        this.step1Content.classList.add("hidden");
        this.step2Content.classList.remove("hidden");

        this.welcomePlayerName.textContent = playerName;
        router.navigateTo('/pong/single-player/ready');
      }
    });
    this.startGameBtn.addEventListener("click", async () => {
      console.log("starting game for: ", this.welcomePlayerName.textContent);
      getElementById<HTMLElement>("singlePlayerStepper").classList.add("hidden");
      this.gameCanvas.classList.remove("hidden");

      startGame('pong');//new addtion to facilitate killing of gameloop later

      const playerName = this.welcomePlayerName.textContent || "Player 1";
      await selectGame('pong', 'ai', [playerName]);

    });
  }
  private updateStepToCompleted(icon: HTMLElement): void {
    icon.classList.remove("bg-yellow-500", "text-black");
    icon.classList.add("bg-green-500", "text-white");
    icon.innerHTML = "✓";
  }

  private updateStepToActive(icon: HTMLElement): void {
    icon.classList.remove("bg-gray-300", "text-gray-600");
    icon.classList.add("bg-yellow-500", "text-black");

    const parentElement = icon.parentElement;
    if (parentElement) {
      const lastSpan = parentElement.querySelector("span:last-child");
      if (lastSpan) {
        lastSpan.classList.remove("text-gray-400");
      }
    }
  }
}

class TwoVsTwoManager {
  private player1Input: HTMLInputElement;
  private player2Input: HTMLInputElement;
  private player3Input: HTMLInputElement;
  private player4Input: HTMLInputElement;
  private registerTeamAbtn: HTMLButtonElement;
  private registerTeamBbtn: HTMLButtonElement;
  private TeamAcontent: HTMLElement;
  private TeamBcontent: HTMLElement;
  private start2V2content: HTMLElement;
  private Team1Icon: HTMLElement;
  private Team2Icon: HTMLElement;
  private start2V2Icon: HTMLElement;
  private teamAPlayer1: HTMLElement;
  private teamAPlayer2: HTMLElement;
  private teamBPlayer1: HTMLElement;
  private teamBPlayer2: HTMLElement;
  private start2v2GameBtn: HTMLButtonElement;
  private gameMode: string;

  constructor() {
    this.player1Input = getElementById<HTMLInputElement>("player1Input");
    this.player2Input = getElementById<HTMLInputElement>("player2Input");
    this.player3Input = getElementById<HTMLInputElement>("player3Input");
    this.player4Input = getElementById<HTMLInputElement>("player4Input");

    this.registerTeamAbtn =
      getElementById<HTMLButtonElement>("registerTeamAbtn");
    this.registerTeamBbtn =
      getElementById<HTMLButtonElement>("registerTeamBbtn");
    this.TeamAcontent = getElementById<HTMLElement>("teamAcontent");
    this.TeamBcontent = getElementById<HTMLElement>("teamBcontent");

    this.start2V2content = getElementById<HTMLElement>("start2V2content");

    this.Team1Icon = getElementById<HTMLElement>("team1Icon");
    this.Team2Icon = getElementById<HTMLElement>("team2Icon");
    this.start2V2Icon = getElementById<HTMLElement>("start2V2Icon");

    this.teamAPlayer1 = getElementById<HTMLElement>("teamAPlayer1");
    this.teamAPlayer2 = getElementById<HTMLElement>("teamAPlayer2");
    this.teamBPlayer1 = getElementById<HTMLElement>("teamBPlayer1");
    this.teamBPlayer2 = getElementById<HTMLElement>("teamBPlayer2");
    this.start2v2GameBtn = getElementById<HTMLButtonElement>("start2v2GameBtn");

    this.gameMode = globalNameRegistry.registrationModes.PONG_2V2;

    this.initializeEventListeners();
  }
  private initializeEventListeners(): void {
    getElementById<HTMLButtonElement>("twoVsTwoBtn").addEventListener(
      "click",
      () => {
        console.log("2v2 clicked");
        // getElementById<HTMLElement>("gameModeSelection").classList.add(
        //   "hidden"
        // );
        // getElementById<HTMLElement>("twoVersusTwoStepper").classList.remove(
        //   "hidden"
        // );
        globalNameRegistry.clearGameMode(this.gameMode);
        router.navigateTo('/pong/2v2');

      }
    );

    getElementById<HTMLElement>("backToModesFrom2v2").addEventListener(
      "click",
      () => {
        console.log("back to modes from 2v2 clicked");
        // getElementById<HTMLElement>("twoVersusTwoStepper").classList.add(
        //   "hidden"
        // );
        // getElementById<HTMLElement>("gameModeSelection").classList.remove(
        //   "hidden"
        // );
        globalNameRegistry.clearGameMode(this.gameMode);
        router.navigateTo('/pong');
      }
    );

    this.player1Input.addEventListener("input", () => this.validateTeamA());
    this.player2Input.addEventListener("input", () => this.validateTeamA());
    this.player3Input.addEventListener("input", () => this.validateTeamB());
    this.player4Input.addEventListener("input", () => this.validateTeamB());

    this.registerTeamAbtn.addEventListener("click", () => {
      // console.log(
      //   "Team A registered:",
      //   this.player1Input.value,
      //   this.player2Input.value
      // );

      const p1Name =  this.player1Input.value.trim();
      const p2Name =  this.player2Input.value.trim();

      if (!p1Name || !isValidUserName(p1Name) || !p2Name || !isValidUserName(p2Name)) {
        console.error("Invalid player names");
        return;
      }

      const currentP1 = this.getCurrentRegisteredName(0);
      const currentP2 = this.getCurrentRegisteredName(1);

      if (currentP1) {
        globalNameRegistry.unregisterName(currentP1, this.gameMode, 0);
      }
      if (currentP2) {
        globalNameRegistry.unregisterName(currentP2, this.gameMode, 1);
      }

      const p1Success = globalNameRegistry.registerName(p1Name, this.gameMode, 0);
      const p2Success = globalNameRegistry.registerName(p2Name, this.gameMode, 1);

      if (!p1Success || !p2Success) {
        alert("Registration failed. One or both names are already taken.");
        return;
      }

      // if(!p1Name || !isValidUserName(p1Name) || !p2Name || isValidUserName(p2Name)){
      //   console.log("Invalid player names");
      //   return;
      // }
      console.log("Team A registered:", p1Name, p2Name);
      this.updateStepToCompleted(this.Team1Icon);
      this.updateStepToActive(this.Team2Icon);

      this.TeamAcontent.classList.add("hidden");
      this.TeamBcontent.classList.remove("hidden");
      router.navigateTo('/pong/2v2/team-b');
    });

    this.registerTeamBbtn.addEventListener("click", () => {
      // console.log(
      //   "Team B registered:",
      //   this.player3Input.value,
      //   this.player4Input.value
      // );

      const p3Name = this.player3Input.value.trim();
      const p4Name = this.player4Input.value.trim();

      if (!p3Name || !isValidUserName(p3Name) || !p4Name || !isValidUserName(p4Name)){
        console.error("Invalid player names");
        return;
      }

      const currentP3 = this.getCurrentRegisteredName(2);
      const currentP4 = this.getCurrentRegisteredName(3);

      if (currentP3) {
        globalNameRegistry.unregisterName(currentP3, this.gameMode, 2);
      }
      if (currentP4) {
        globalNameRegistry.unregisterName(currentP4, this.gameMode, 3);
      }

      const p3Success = globalNameRegistry.registerName(p3Name, this.gameMode, 2);
      const p4Success = globalNameRegistry.registerName(p4Name, this.gameMode, 3);

      if (!p3Success || !p4Success) {
        alert("Registration failed. One or both names are already taken.");
        return;
      }

      console.log("Team B registered:", p3Name, p4Name);
      this.updateStepToCompleted(this.Team2Icon);
      this.updateStepToActive(this.start2V2Icon);

      this.TeamBcontent.classList.add("hidden");
      this.start2V2content.classList.remove("hidden");

      this.teamAPlayer1.textContent = this.player1Input.value;
      this.teamAPlayer2.textContent = this.player2Input.value;
      this.teamBPlayer1.textContent = this.player3Input.value;
      this.teamBPlayer2.textContent = this.player4Input.value;
      router.navigateTo('/pong/2v2/ready');

    });
    this.start2v2GameBtn.addEventListener("click", async () => {
      console.log("Starting 2v2 game!");
      console.log(
        "Team A:",
        this.teamAPlayer1.textContent,
        this.teamAPlayer2.textContent
      );
      console.log(
        "Team B:",
        this.teamBPlayer1.textContent,
        this.teamBPlayer2.textContent
      );

      getElementById<HTMLElement>("twoVersusTwoStepper").classList.add(
        "hidden"
      );
      getElementById<HTMLElement>("gameCanvas").classList.remove("hidden");


      startGame('pong');//new addtion to set flag and facilitate killing of gameloop later

      const players = [
        this.teamAPlayer1.textContent || "Player 1",
        this.teamAPlayer2.textContent || "Player 2",
        this.teamBPlayer1.textContent || "Player 3",
        this.teamBPlayer2.textContent || "Player 4",
      ];
      await selectGame('pong', '2v2', players);
    });
  }
  // private validateTeamA(): void {
  //   const p1: string = this.player1Input.value.trim();
  //   const p2: string = this.player2Input.value.trim();
  //   const isValid: boolean = p1.length > 0 && p2.length > 0 && p1 !== p2;
  //   this.registerTeamAbtn.disabled = !isValid;
  // }
  private validateTeamA(): void {
    const p1: string = this.player1Input.value.trim();
    const p2: string = this.player2Input.value.trim();

    const p1Valid = isValidUserName(this.player1Input.value);
    const p2Valid = isValidUserName(this.player2Input.value);

    const p1Available= globalNameRegistry.isNameAvailable(p1, this.gameMode, 0);
    const p2Available= globalNameRegistry.isNameAvailable(p2, this.gameMode, 1);

    if (p1.length === 0) {
      this.player1Input.style.borderColor = '';
      this.player1Input.style.borderWidth = '';
      this.player1Input.title = '';
    } else if (!p1Valid) {
      showUsernameError(this.player1Input, "Username cannot contain spaces");
    } else if (!p1Available){
        const owner = globalNameRegistry.getNameOwner(p1);
        if(owner && owner.gameMode === this.gameMode){
          showUsernameError(this.player1Input, `Already registered by Player ${owner.playerIndex + 1}`);
        } else {
          showUsernameError(this.player1Input, "Username is already registered");
        }
    } else {
      showUsernameSuccess(this.player1Input);
    }
    if (p2.length === 0) {
      this.player2Input.style.borderColor = '';
      this.player2Input.style.borderWidth = '';
      this.player2Input.title = '';
    } else if (!p2Valid) {
      showUsernameError(this.player2Input, "Username cannot contain spaces");
    } else if (p2.length > 0 && p1.toLowerCase() === p2.toLowerCase()) {
      showUsernameError(this.player2Input, "Username must be different from player 1");
    } else if (!p2Available) {
        const owner = globalNameRegistry.getNameOwner(p2);
        if(owner && owner.gameMode === this.gameMode){
          showUsernameError(this.player2Input, `Already registered by Player ${owner.playerIndex + 1}`);
        } else {
          showUsernameError(this.player2Input, "Username is already registered");
        }    
    }else {
      showUsernameSuccess(this.player2Input);
    }
    const isValid: boolean = p1Valid && p2Valid && p1Available && p2Available && p1.length > 0 &&  p2.length > 0 && p1.toLowerCase() !== p2.toLowerCase();
    this.registerTeamAbtn.disabled = !isValid;
  }
  // private validateTeamB(): void {
  //   const p1: string = this.player1Input.value.trim();
  //   const p2: string = this.player2Input.value.trim();
  //   const p3: string = this.player3Input.value.trim();
  //   const p4: string = this.player4Input.value.trim();

  //   const isValid: boolean =
  //     p3.length > 0 &&
  //     p4.length > 0 &&
  //     p3 !== p4 &&
  //     p3 !== p1 &&
  //     p3 !== p2 &&
  //     p4 !== p1 &&
  //     p4 !== p2;
  //   this.registerTeamBbtn.disabled = !isValid;
  // }

  private validateTeamB(): void {
    const p1: string = this.player1Input.value.trim();
    const p2: string = this.player2Input.value.trim();
    const p3: string = this.player3Input.value.trim();
    const p4: string = this.player4Input.value.trim();

    const p3Valid = isValidUserName(this.player3Input.value);
    const p4Valid = isValidUserName(this.player4Input.value);

    const p3Available = globalNameRegistry.isNameAvailable(p3, this.gameMode, 2);
    const p4Available = globalNameRegistry.isNameAvailable(p4, this.gameMode, 3);

    if (p3.length === 0) {
      this.player3Input.style.borderColor = '';
      this.player3Input.style.borderWidth = '';
      this.player3Input.title = '';
    } else if (!p3Valid) {
      showUsernameError(this.player3Input, "Username cannot contain spaces");
    } else if ([p1.toLowerCase(), p2.toLowerCase()].includes(p3.toLowerCase())) {
      showUsernameError(this.player3Input, "Username must be different from Team A players");
    } else if (!p3Available){
        const owner = globalNameRegistry.getNameOwner(p3);
        if(owner && owner.gameMode === this.gameMode){
          showUsernameError(this.player3Input, `Already registered by Player ${owner.playerIndex + 1}`);
        } else {
          showUsernameError(this.player3Input, "Username is already registered");
        }    
    }else {
      showUsernameSuccess(this.player3Input);
    }

    if (p4.length === 0) {
      this.player4Input.style.borderColor = '';
      this.player4Input.style.borderWidth = '';
      this.player4Input.title = '';
    } else if (!p4Valid) {
      showUsernameError(this.player4Input, "Username cannot contain spaces");
    } else if ([p1.toLowerCase(), p2.toLowerCase(), p3.toLowerCase()].includes(p4.toLowerCase())) {
      showUsernameError(this.player4Input, "Username must be different from other players");
    } else if (!p4Available) {
        const owner = globalNameRegistry.getNameOwner(p4);
        if(owner && owner.gameMode === this.gameMode){
          showUsernameError(this.player4Input, `Already registered by Player ${owner.playerIndex + 1}`);
        } else {
          showUsernameError(this.player4Input, "Username is already registered");
        }    
    }
      else {
      showUsernameSuccess(this.player4Input);
    }
    const isValid: boolean = p3Valid && p4Valid && p3Available && p4Available &&
      p3.length > 0 && p4.length > 0 && 
      p3.toLowerCase() !== p4.toLowerCase() && 
      p3.toLowerCase() !== p1.toLowerCase() && 
      p3.toLowerCase() !== p2.toLowerCase() &&
      p4.toLowerCase() !== p1.toLowerCase() &&
      p4.toLowerCase() !== p2.toLowerCase();
    this.registerTeamBbtn.disabled = !isValid;
  }

  private getCurrentRegisteredName(playerIndex: number): string {
    const displayElements = [
      this.teamAPlayer1,
      this.teamAPlayer2,
      this.teamBPlayer1,
      this.teamBPlayer2
    ];
    const displayElement = displayElements[playerIndex];
    return displayElement && displayElement.textContent 
      ? displayElement.textContent.trim() 
      : '';
  }  

  private updateStepToCompleted(icon: HTMLElement): void {
    icon.classList.remove("bg-yellow-500", "text-black");
    icon.classList.add("bg-green-500", "text-white");
    icon.innerHTML = "✓";
  }
  private updateStepToActive(icon: HTMLElement): void {
    icon.classList.remove("bg-gray-300", "text-gray-600");
    icon.classList.add("bg-yellow-500", "text-black");
    const parentElement = icon.parentElement;
    if (parentElement) {
      const lastSpan = parentElement.querySelector("span:last-child");
      if (lastSpan) {
        lastSpan.classList.remove("text-gray-400");
      }
    }
  }
}

class TournamentManager {
  private tournamentInputs: HTMLInputElement[];
  private registerButtons: HTMLButtonElement[];
  private stepsContents: HTMLElement[];
  private stepIcons: HTMLElement[];
  private showPlayerElements: HTMLElement[];
  private startTournamentGameBtn: HTMLButtonElement;
  private gameMode: string;

  constructor() {
    this.tournamentInputs = [
      getElementById<HTMLInputElement>("tournamentPlayer1Input"),
      getElementById<HTMLInputElement>("tournamentPlayer2Input"),
      getElementById<HTMLInputElement>("tournamentPlayer3Input"),
      getElementById<HTMLInputElement>("tournamentPlayer4Input"),
    ];
    this.registerButtons = [
      getElementById<HTMLButtonElement>("registerTournamentPlayer1Btn"),
      getElementById<HTMLButtonElement>("registerTournamentPlayer2Btn"),
      getElementById<HTMLButtonElement>("registerTournamentPlayer3Btn"),
      getElementById<HTMLButtonElement>("registerTournamentPlayer4Btn"),
    ];
    this.stepsContents = [
      getElementById<HTMLElement>("tournamentStep1Content"),
      getElementById<HTMLElement>("tournamentStep2Content"),
      getElementById<HTMLElement>("tournamentStep3Content"),
      getElementById<HTMLElement>("tournamentStep4Content"),
      getElementById<HTMLElement>("tournamentStep5Content"),
    ];
    this.stepIcons = [
      getElementById<HTMLElement>("tournament1Icon"),
      getElementById<HTMLElement>("tournament2Icon"),
      getElementById<HTMLElement>("tournament3Icon"),
      getElementById<HTMLElement>("tournament4Icon"),
      getElementById<HTMLElement>("startTournamentIcon"),
    ];
    this.showPlayerElements = [
      getElementById<HTMLElement>("tournamentShowPlayer1"),
      getElementById<HTMLElement>("tournamentShowPlayer2"),
      getElementById<HTMLElement>("tournamentShowPlayer3"),
      getElementById<HTMLElement>("tournamentShowPlayer4"),
    ];
    this.startTournamentGameBtn = getElementById<HTMLButtonElement>(
      "startTournamentGameBtn"
    );
    this.gameMode = globalNameRegistry.registrationModes.PONG_TOURNAMENT;
    this.initializeEventListeners();
  }
  private initializeEventListeners(): void {
    getElementById<HTMLButtonElement>(
      "backToModesFromTournament"
    ).addEventListener("click", () => {
      console.log("back from tournament clicked!");
      // getElementById<HTMLElement>("gameModeSelection").classList.remove(
      //   "hidden"
      // );
      // getElementById<HTMLElement>("tournamentStepper").classList.add("hidden");
      globalNameRegistry.clearGameMode(this.gameMode)
      router.navigateTo('/pong');

    });

    getElementById<HTMLButtonElement>("tournamentBtn").addEventListener(
      "click",
      () => {
        console.log("tournament button clicked!");
        // getElementById<HTMLElement>("gameModeSelection").classList.add(
        //   "hidden"
        // );
        // getElementById<HTMLElement>("tournamentStepper").classList.remove(
        //   "hidden"
        // );
        globalNameRegistry.clearGameMode(this.gameMode);
        router.navigateTo('/pong/tournament');
      }
    );
    this.tournamentInputs.forEach((input, index) => {
      input.addEventListener("input", () =>
        this.validateTournamentPlayer(index)
      );
    });
    this.registerButtons.forEach((button, index) => {
      button.addEventListener("click", () =>
        this.registerTournamentPlayer(index)
      );
    });
    this.startTournamentGameBtn.addEventListener("click", async () => {
      console.log("Starting tournament!");
      console.log("Players:", this.showPlayerElements[0].textContent, this.showPlayerElements[1].textContent, this.showPlayerElements[2].textContent, this.showPlayerElements[3].textContent);
      getElementById<HTMLElement>('tournamentStepper').classList.add('hidden');
      getElementById<HTMLElement>('gameCanvas').classList.remove('hidden');

      startGame('pong');//new addtion to facilitate killing of gameloop later

      const players = [
        this.showPlayerElements[0].textContent || "Player 1",
        this.showPlayerElements[1].textContent || "Player 2",
        this.showPlayerElements[2].textContent || "Player 3",
        this.showPlayerElements[3].textContent || "Player 4",
      ];
      await selectGame('pong', 'tournament', players);
    });
  }

  // private validateTournamentPlayer(playerIndex: number): void {
  //   const currentPlayerName: string =
  //     this.tournamentInputs[playerIndex].value.trim();
  //   const previousPlayerNames: string[] = [];
  //   for (let i = 0; i < playerIndex; i++) {
  //     previousPlayerNames.push(this.tournamentInputs[i].value.trim());
  //   }
  //   const isValid: boolean =
  //     currentPlayerName.length > 0 &&
  //     !previousPlayerNames.includes(currentPlayerName);
  //   this.registerButtons[playerIndex].disabled = !isValid;
  // }
  private validateTournamentPlayer(playerIndex: number): void {
    const currentInput = this.tournamentInputs[playerIndex];
    const currentPlayerName: string = currentInput.value.trim();
    // const previousPlayerNames: string[] = [];
    const isValidName = isValidUserName(currentInput.value);

    const isNameAvailable = globalNameRegistry.isNameAvailable(currentPlayerName, this.gameMode, playerIndex);
    let errorMessage = '';
    if(currentPlayerName.length === 0){
      currentInput.style.borderColor = '';
      currentInput.style.borderWidth = '';
      currentInput.title = ''
    } else if (!isValidName){
      errorMessage = "Username cannot contain spaces";
    } else if (!isNameAvailable) {
      const owner = globalNameRegistry.getNameOwner(currentPlayerName);
      if (owner && owner.gameMode === this.gameMode){
        errorMessage = `This username is already registered by Player ${owner.playerIndex + 1}`;
      } else {
        errorMessage = "This username is already registered by another Player";
      }
    }
    if (errorMessage){
      showUsernameError(currentInput, errorMessage);
    } else if (currentPlayerName.length > 0){
      showUsernameSuccess(currentInput);
    }
    // for (let i = 0; i < playerIndex; i++) {
    //   previousPlayerNames.push(this.tournamentInputs[i].value.trim());
    // }
    // const isUnique = !previousPlayerNames.includes(currentPlayerName);
    // if (currentPlayerName.length === 0) {
    //   currentInput.style.borderColor = '';
    //   currentInput.style.borderWidth = '';
    //   currentInput.title = '';//new
    // } else if (!isValidName) {
    //   showUsernameError(currentInput, "Username cannot contain spaces");
    // } else if (!isUnique) {
    //   showUsernameError(currentInput, "Username must be different from other players");
    // } else {
    //   showUsernameSuccess(currentInput);
    // }
    const isValid: boolean = currentPlayerName.length > 0 && isValidName && isNameAvailable;
    this.registerButtons[playerIndex].disabled = !isValid;
  }
  //implement button code T_T
  // private registerTournamentPlayer(playerIndex: number): void {
  //   const playerName: string = this.tournamentInputs[playerIndex].value;
  //   console.log(`player ${playerIndex + 1} registered:`, playerName);

  //   this.updateStepToCompleted(this.stepIcons[playerIndex]); 

  //   this.stepsContents[playerIndex].classList.add("hidden");

  //   if (playerIndex < 3) {
  //     this.updateStepToActive(this.stepIcons[playerIndex + 1]);
  //     this.stepsContents[playerIndex + 1].classList.remove("hidden");
  //     router.navigateTo(`/pong/tournament/player-${playerIndex + 2}`);
  //   } else {
  //     this.updateStepToActive(this.stepIcons[4]);
  //     this.stepsContents[4].classList.remove("hidden");

  //     this.tournamentInputs.forEach((input, index) => {
  //       this.showPlayerElements[index].textContent = input.value;
  //     });
  //     router.navigateTo('/pong/tournament/ready');
  //   }
  // }

  private getCurrentRegisteredName(playerIndex: number): string {
    const displayElement = this.showPlayerElements[playerIndex];
    return displayElement && displayElement.textContent ? displayElement.textContent.trim() : '';
  }

  private registerTournamentPlayer(playerIndex: number): void {
    const playerName: string = this.tournamentInputs[playerIndex].value.trim();

    if (!playerName || !isValidUserName(playerName)){
      console.error("Invalid player name: ", playerName);
      return;
    }

    const currentRegisteredName = this.getCurrentRegisteredName(playerIndex);
    
    if (currentRegisteredName){
      globalNameRegistry.unregisterName(currentRegisteredName, this.gameMode, playerIndex);
    }

    const registrationSuccess = globalNameRegistry.registerName(playerName, this.gameMode, playerIndex);

    if(!registrationSuccess){
      alert(`"${playerName}" is already taken. Please choose a different name.`);
      return;
    }
    console.log(`player ${playerIndex + 1} registered:`, playerName);

    this.updateStepToCompleted(this.stepIcons[playerIndex]); 
    this.stepsContents[playerIndex].classList.add("hidden");

    if (playerIndex < 3) {
      this.updateStepToActive(this.stepIcons[playerIndex + 1]);
      this.stepsContents[playerIndex + 1].classList.remove("hidden");
      router.navigateTo(`/pong/tournament/player-${playerIndex + 2}`);
    } else {
      this.updateStepToActive(this.stepIcons[4]);
      this.stepsContents[4].classList.remove("hidden");

      this.tournamentInputs.forEach((input, index) => {
        this.showPlayerElements[index].textContent = input.value;
      });
      router.navigateTo('/pong/tournament/ready');
    }
  }

  private updateStepToCompleted(icon: HTMLElement): void {
    icon.classList.remove("bg-yellow-500", "text-black");
    icon.classList.add("bg-green-500", "text-white");
    icon.innerHTML = "✓";
  }
  private updateStepToActive(icon: HTMLElement): void {
    icon.classList.remove("bg-gray-300", "text-gray-600");
    icon.classList.add("bg-yellow-500", "text-black");
    const parentElement = icon.parentElement;
    if (parentElement) {
      const lastSpan = parentElement.querySelector("span:last-child");
      if (lastSpan) {
        lastSpan.classList.remove("text-gray-400");
      }
    }
  }
}


//SNAKE GAME MANAGER
class SnakeTournamentManager {
  private snakeTournamentInputs: HTMLInputElement[];
  private snakeRegisterButtons: HTMLButtonElement[];
  private snakeStepsContents: HTMLElement[];
  private snakeStepIcons: HTMLElement[];
  private snakeShowPlayerElements: HTMLElement[];
  private snakeStartTournamentGameBtn: HTMLButtonElement;
  private gameMode: string;

  constructor() {
    this.snakeTournamentInputs = [
      getElementById<HTMLInputElement>("snakeTournamentPlayer1Input"),
      getElementById<HTMLInputElement>("snakeTournamentPlayer2Input"),
      getElementById<HTMLInputElement>("snakeTournamentPlayer3Input"),
      getElementById<HTMLInputElement>("snakeTournamentPlayer4Input"),
    ];
    this.snakeRegisterButtons = [
      getElementById<HTMLButtonElement>("snakeRegisterTournamentPlayer1Btn"),
      getElementById<HTMLButtonElement>("snakeRegisterTournamentPlayer2Btn"),
      getElementById<HTMLButtonElement>("snakeRegisterTournamentPlayer3Btn"),
      getElementById<HTMLButtonElement>("snakeRegisterTournamentPlayer4Btn"),
    ];
    this.snakeStepsContents = [
      getElementById<HTMLElement>("snakeTournamentStep1Content"),
      getElementById<HTMLElement>("snakeTournamentStep2Content"),
      getElementById<HTMLElement>("snakeTournamentStep3Content"),
      getElementById<HTMLElement>("snakeTournamentStep4Content"),
      getElementById<HTMLElement>("snakeTournamentStep5Content"),
    ];
    this.snakeStepIcons = [
      getElementById<HTMLElement>("snakeTournament1Icon"),
      getElementById<HTMLElement>("snakeTournament2Icon"),
      getElementById<HTMLElement>("snakeTournament3Icon"),
      getElementById<HTMLElement>("snakeTournament4Icon"),
      getElementById<HTMLElement>("snakeStartTournamentIcon"),
    ];
    this.snakeShowPlayerElements = [
      getElementById<HTMLElement>("snakeTournamentShowPlayer1"),
      getElementById<HTMLElement>("snakeTournamentShowPlayer2"),
      getElementById<HTMLElement>("snakeTournamentShowPlayer3"),
      getElementById<HTMLElement>("snakeTournamentShowPlayer4"),
    ];
    this.snakeStartTournamentGameBtn = getElementById<HTMLButtonElement>(
      "snakeStartTournamentGameBtn"
    );
    this.gameMode = globalNameRegistry.registrationModes.SNAKE_TOURNAMENT;
    this.initializeEventListeners();
  }

  private initializeEventListeners(): void {
    getElementById<HTMLButtonElement>(
      "snakeBackToModesFromTournament"
    ).addEventListener("click", () => {
      console.log("back from snake tournament clicked!");
      // getElementById<HTMLElement>("snakeGameModeSelection").classList.remove(
      //   "hidden"
      // );
      // getElementById<HTMLElement>("snakeTournamentStepper").classList.add("hidden");
      globalNameRegistry.clearGameMode(this.gameMode);
      router.navigateTo('/snake');
    });

    getElementById<HTMLButtonElement>("snakeTournamentBtn").addEventListener(
      "click",
      () => {
        console.log("snake tournament button clicked!");
        // getElementById<HTMLElement>("snakeGameModeSelection").classList.add(
        //   "hidden"
        // );
        // getElementById<HTMLElement>("snakeTournamentStepper").classList.remove(
        //   "hidden"
        // );
        globalNameRegistry.clearGameMode(this.gameMode);
        router.navigateTo('/snake/tournament');

      }
    );

    this.snakeTournamentInputs.forEach((input, index) => {
      input.addEventListener("input", () =>
        this.validateTournamentPlayer(index)
      );
    });
    this.snakeRegisterButtons.forEach((button, index) => {
      button.addEventListener("click", () =>
        this.registerTournamentPlayer(index)
      );
    });

    this.snakeStartTournamentGameBtn.addEventListener("click", async () => {
      console.log("Starting snake tournament!");
      console.log("Players:",
        this.snakeShowPlayerElements[0].textContent,
        this.snakeShowPlayerElements[1].textContent,
        this.snakeShowPlayerElements[2].textContent,
        this.snakeShowPlayerElements[3].textContent
      );
      getElementById<HTMLElement>('snakeTournamentStepper').classList.add('hidden');
      getElementById<HTMLElement>('snakeCanvas').classList.remove('hidden');

      startGame('snake');//new addtion to facilitate killing of gameloop later

      const players = [
        this.snakeShowPlayerElements[0].textContent || "Player 1",
        this.snakeShowPlayerElements[1].textContent || "Player 2",
        this.snakeShowPlayerElements[2].textContent || "Player 3",
        this.snakeShowPlayerElements[3].textContent || "Player 4",
      ];
      await selectGame('snake', 'tournament', players);
    });
  }

  // private validateTournamentPlayer(playerIndex: number): void {
  //   const currentPlayerName: string =
  //     this.snakeTournamentInputs[playerIndex].value.trim();
  //   const previousPlayerNames: string[] = [];
  //   for (let i = 0; i < playerIndex; i++) {
  //     previousPlayerNames.push(this.snakeTournamentInputs[i].value.trim());
  //   }
  //   const isValid: boolean =
  //     currentPlayerName.length > 0 &&
  //     !previousPlayerNames.includes(currentPlayerName);
  //   this.snakeRegisterButtons[playerIndex].disabled = !isValid;
  // }

private validateTournamentPlayer(playerIndex: number): void {
  const currentInput = this.snakeTournamentInputs[playerIndex];
  const currentPlayerName: string = currentInput.value.trim();
  // const previousPlayerNames: string[] = [];
  
  // for (let i = 0; i < playerIndex; i++) {
  //   previousPlayerNames.push(this.snakeTournamentInputs[i].value.trim());
  // }
  
  const isValidName = isValidUserName(currentInput.value);
  // const isUnique = !previousPlayerNames.includes(currentPlayerName);

  const isNameAvailable = globalNameRegistry.isNameAvailable(
    currentPlayerName,
    this.gameMode,
    playerIndex
  );
  
  let errorMessage = '';

  if (currentPlayerName.length === 0) {
    currentInput.style.borderColor = '';
    currentInput.style.borderWidth = '';
  } else if (!isValidName) {
    // showUsernameError(currentInput, "Username cannot contain spaces");
    errorMessage = "Username cannot contain spaces";
  } else if (!isNameAvailable) {
    // showUsernameError(currentInput, "Username must be different from other players");

      const owner = globalNameRegistry.getNameOwner(currentPlayerName);
      if(owner && owner.gameMode === this.gameMode){
        errorMessage =  `This username is already registered by Player ${owner.playerIndex + 1}`;
      } else {
        errorMessage = "This username is already registered by another player";
      }    
  }
    if (errorMessage) {
      showUsernameError(currentInput, errorMessage);
    } else if (currentPlayerName.length > 0) {
      showUsernameSuccess(currentInput);
    }
  
  const isValid: boolean = currentPlayerName.length > 0 && isValidName && isNameAvailable;
  this.snakeRegisterButtons[playerIndex].disabled = !isValid;
}
  private registerTournamentPlayer(playerIndex: number): void {
    const playerName: string = this.snakeTournamentInputs[playerIndex].value.trim();
    // console.log(`snake player ${playerIndex + 1} registered:`, playerName);

    if(!playerName || !isValidUserName(playerName)){
      console.log("Invalid player name: ", playerName);
      return;
    }

    const currentRegisteredName = this.getCurrentRegisteredName(playerIndex);

    if (currentRegisteredName) {
      globalNameRegistry.unregisterName(currentRegisteredName, this.gameMode, playerIndex);
    }

    const registrationSuccess = globalNameRegistry.registerName(playerName, this.gameMode, playerIndex);

    if(!registrationSuccess){
      alert(`"${playerName}" is already taken. Please choose a different name.`);
      return;
    }
    console.log(`snake player ${playerIndex + 1} registered:`, playerName);

    this.updateStepToCompleted(this.snakeStepIcons[playerIndex]);

    this.snakeStepsContents[playerIndex].classList.add("hidden");

    if (playerIndex < 3) {
      this.updateStepToActive(this.snakeStepIcons[playerIndex + 1]);
      this.snakeStepsContents[playerIndex + 1].classList.remove("hidden");
      router.navigateTo(`/snake/tournament/player-${playerIndex + 2}`);

    } else {
      this.updateStepToActive(this.snakeStepIcons[4]);
      this.snakeStepsContents[4].classList.remove("hidden");

      this.snakeTournamentInputs.forEach((input, index) => {
        this.snakeShowPlayerElements[index].textContent = input.value;
      });
      router.navigateTo('/snake/tournament/ready');

    }
  }
  private getCurrentRegisteredName(playerIndex: number): string {
    const displayElement = this.snakeShowPlayerElements[playerIndex];
    return displayElement && displayElement.textContent 
      ? displayElement.textContent.trim() 
      : '';
  }

  private updateStepToCompleted(icon: HTMLElement): void {
    icon.classList.remove("bg-yellow-500", "text-black");
    icon.classList.add("bg-green-500", "text-white");
    icon.innerHTML = "✓";
  }

  private updateStepToActive(icon: HTMLElement): void {
    icon.classList.remove("bg-gray-300", "text-gray-600");
    icon.classList.add("bg-yellow-500", "text-black");
    const parentElement = icon.parentElement;
    if (parentElement) {
      const lastSpan = parentElement.querySelector("span:last-child");
      if (lastSpan) {
        lastSpan.classList.remove("text-gray-400");
      }
    }
  }
}

function isValidUserName(username: string): boolean {
  const trimmed = username.trim();
  return (trimmed.length > 0 && !trimmed.includes(' '));
}

function showUsernameError(inputElement: HTMLInputElement, message: string): void {
  inputElement.style.borderColor = 'red';
  inputElement.style.borderWidth = '3px';
  inputElement.title = message;
}

function showUsernameSuccess(inputElement: HTMLInputElement): void {
  inputElement.style.borderColor = 'green';
  inputElement.style.borderWidth = '3px';
  inputElement.title = '';

}


function killPongGame():void{
  console.log("❌killing pong game");

  stopGame();

  const gameCanvas = getElementById<HTMLCanvasElement>("gameCanvas");
  const ctx = gameCanvas.getContext("2d");
  if (ctx){
    ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
  }
  gameCanvas.classList.add("hidden");
  // getElementById<HTMLElement>("gameModeSelection").classList.remove("hidden");
  // getElementById<HTMLElement>("singlePlayerStepper").classList.add("hidden");
  // getElementById<HTMLElement>("twoVersusTwoStepper").classList.add("hidden");
  // getElementById<HTMLElement>("tournamentStepper").classList.add("hidden");
  router.navigateTo('/');

  console.log("✅ pong game killed successfully");

}

function killSnakeGame():void{
  console.log("❌killing snake game");

  stopGame();

  const snakeCanvas = getElementById<HTMLCanvasElement>("snakeCanvas");
  const ctx = snakeCanvas.getContext("2d");
  if (ctx){
    ctx.clearRect(0, 0, snakeCanvas.width, snakeCanvas.height);
  }
  snakeCanvas.classList.add("hidden");
  // getElementById<HTMLElement>("snakeGameModeSelection").classList.remove("hidden");

  // getElementById<HTMLElement>("snakeTournamentStepper").classList.add("hidden");
  router.navigateTo('/');

  console.log("✅ Snake game killed successfully");

}

document.addEventListener("DOMContentLoaded", () => {
  new SinglePlayerManager();
  new TwoVsTwoManager();
  new TournamentManager();
  new SnakeTournamentManager();
  
  getElementById<HTMLButtonElement>("closePongModal").addEventListener("click", ()=>{
    // killPongGame();
    // getElementById<HTMLElement>("pongModal").classList.add("hidden");
    if(isGameRunning()){
      killPongGame();
      router.navigateTo('/');
    }else{
      router.navigateTo('/');
    }
  });

  getElementById<HTMLButtonElement>("closeSnakeModal").addEventListener("click", ()=>{
  if(isGameRunning()){
    killSnakeGame();
    router.navigateTo('/');
  }else{
    router.navigateTo('/');
  }
    // getElementById<HTMLElement>("snakeModal").classList.add("hidden");
  });

  getElementById<HTMLButtonElement>("pongButton").addEventListener("click", () => {
    router.navigateTo('/pong');
  });

  getElementById<HTMLButtonElement>("snakeButton").addEventListener("click", () => {
    router.navigateTo('/snake');
  });

});
