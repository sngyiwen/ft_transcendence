export interface SG60Themes{
    snakeRedWhite: boolean;
    snakeOngLai: boolean;
    snakeSpeed: 'slow' | 'medium' | 'fast';
    pongRedWhite: boolean;
    pongOngLai: boolean;
    pongSpeed: 'slow' | 'medium' | 'fast';
}

export class ThemeManager {
    private static instance: ThemeManager;
    private themes: SG60Themes;
    private listeners: Array<(theme: SG60Themes) => void> =[];

    private constructor() {
        this.themes = (window as any).sg60Themes || {
            snakeRedWhite: false,
            snakeOngLai: false,
            snakeSpeed: 'medium',
            pongRedWhite: false,
            pongOngLai: false,
            pongSpeed: 'medium',
        };
        document.addEventListener('sg60ThemeChanged', (event: any)=>{
            this.themes =event.detail.themes;
            this.notifyListeners();
        });
    }
    private notifyListeners(): void {
        this.listeners.forEach(listener => listener(this.themes))
    }
    getThemes(): SG60Themes{
        return {...this.themes};
    }
    static getInstance(): ThemeManager{
        if(!ThemeManager.instance){
            ThemeManager.instance = new ThemeManager();
        }
        return(ThemeManager.instance);
    }
    onThemeChange(callback: (themes: SG60Themes)=> void): void {
        this.listeners.push(callback);
    }
    getSnakeSpeed(): number {
        switch (this.themes.snakeSpeed){
            case 'slow': return 800;
            case 'fast': return 200;
            default: return 500;
        }
    }
    getSnakeFruit(): string {
        return (this.themes.snakeOngLai ? '🍍' : '🍎');
    }
    getSnakeColors(): {
        board1: string;
        board2:string
    } {
        if (this.themes.snakeRedWhite){
            return {
                board1: '#FF0000',
                 board2: '#FFFFFF' 
            };
        }
        return {
            board1: 'green', 
            board2: 'lightGreen' 
        }
    }
    getPongBallColor(): string {
        return (this.themes.pongOngLai ? '#FFD700' : 'white');
    }
     getPongColors(): {
        background: string;
        lines:string
    } {
        if (this.themes.pongRedWhite){
            return {
                background: '#FF0000',
                lines: '#FFFFFF' 
            };
        }
        return {
            background: 'MidnightBlue', 
            lines: 'grey' 
        }
    }
    getPongSpeedMultiplier(): number {
        switch (this.themes.pongSpeed){
            case 'slow': return 0.7;
            case 'fast': return 1.5;
            default: return 1.0;
        }
    }
}