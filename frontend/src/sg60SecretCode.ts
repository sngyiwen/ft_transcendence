interface SG60Themes{
    snakeRedWhite: boolean;
    snakeOngLai: boolean;
    snakeSpeed: 'slow' | 'medium' | 'fast';
    pongRedWhite: boolean;
    pongOngLai: boolean;
    pongSpeed: 'slow' | 'medium' | 'fast';
}

class SG60SecretCode {

    private sequence: string[] = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight','ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    private userInput: string[] = [];
    private isActivated: boolean = false;
    private themes: SG60Themes = {
        snakeRedWhite: false,
        snakeOngLai: false,
        snakeSpeed: 'medium',
        pongRedWhite: false,
        pongOngLai: false,
        pongSpeed: 'medium',
    };

    constructor(){
        this.loadThemes();

        this.setupKeyListener();
        // this.loadThemes();
        this.setupUI();
    }

    private setupKeyListener():void{
        document.addEventListener('keydown', (e: KeyboardEvent)=> {
            if(document.querySelector('input:focus') || !document.getElementById('pongModal')?.classList.contains('hidden') || !document.getElementById('snakeModal')?.classList.contains('hidden')){
                return;
            }
            this.userInput.push(e.code);
            if(this.userInput.length > this.sequence.length){
                this.userInput.shift();
            }
            if (this.userInput.length === this.sequence.length && this.arrayEqual(this.userInput, this.sequence)){
                this.activateSecretCode();
            }
        });
    }

// this will update UI setup to match HTML IDs
    private setupUI(): void {
            // SG60 Button click handler
            document.getElementById('sg60Button')?.addEventListener('click', () => {
                this.openOffCanvas();
            });
            document.getElementById('closeSg60')?.addEventListener('click', () => {
                this.closeOffCanvas();
            });
            document.getElementById('applySg60Btn')?.addEventListener('click', () => {
                this.applyThemes();
            });
            document.getElementById('applyDefaultBtn')?.addEventListener('click', () => {
                this.resetThemes();
            });
            document.getElementById('snakeRedWhiteTheme')?.addEventListener('change', (e)=>{
                const target = e.target as HTMLInputElement;
                this.themes.snakeRedWhite = target.checked;
                this.saveThemes();
                console.log('snake red white theme:', target.checked);
            });
            document.getElementById('snakeOngLai')?.addEventListener('change', (e)=>{
                const target = e.target as HTMLInputElement;
                this.themes.snakeOngLai = target.checked;
                this.saveThemes();
                console.log('snake Ong Lai:', target.checked);
            });
            document.getElementById('snakeSpeedSlow')?.addEventListener('change', (e)=>{
                const target = e.target as HTMLInputElement;
                if(target.checked){
                    this.themes.snakeSpeed = 'slow';
                    this.saveThemes();
                    console.log('snake speed is set to: slow');
                }
            });
            document.getElementById('snakeSpeedMedium')?.addEventListener('change', (e)=>{
                const target = e.target as HTMLInputElement;
                if(target.checked){
                    this.themes.snakeSpeed = 'medium';
                    this.saveThemes();
                    console.log('snake speed is set to: medium');
                }
            });
            document.getElementById('snakeSpeedFast')?.addEventListener('change', (e)=>{
                const target  = e.target as HTMLInputElement;
                if(target.checked){
                    this.themes.snakeSpeed = 'fast';
                    this.saveThemes();
                    console.log('snake speed is set to: fast');
                }
            });
            document.getElementById('pongRedWhiteTheme')?.addEventListener('change', (e)=>{
                const target = e.target as HTMLInputElement;
                this.themes.pongRedWhite = target.checked;
                this.saveThemes();
                console.log('pong red and white theme: ', target.checked);
            });
            document.getElementById('pongOngLai')?.addEventListener('change', (e)=>{
                const target = e.target as HTMLInputElement;
                this.themes.pongOngLai = target.checked;
                this.saveThemes();
                console.log('pong ong lai: ', target.checked);
            });

            document.getElementById('pongSpeedSlow')?.addEventListener('change', (e)=>{
                const target = e.target as HTMLInputElement;
                if (target.checked)
                {
                    this.themes.pongSpeed = 'slow';
                    this.saveThemes();
                    console.log('Pong speed set to: slow');
                }
            });
            document.getElementById('pongSpeedMedium')?.addEventListener('change', (e)=>{
                const target = e.target as HTMLInputElement;
                if (target.checked)
                {
                    this.themes.pongSpeed = 'medium';
                    this.saveThemes();
                    console.log('Pong speed set to: Medium');
                }
            });
            document.getElementById('pongSpeedFast')?.addEventListener('change', (e)=>{
                const target = e.target as HTMLInputElement;
                if (target.checked)
                {
                    this.themes.pongSpeed = 'fast';
                    this.saveThemes();
                    console.log('Pong speed set to: fast');
                }
            });
        }
    private openOffCanvas(): void {
        const offCanvas = document.getElementById('sg60OffCanvas');
        if (offCanvas) {
            offCanvas.classList.remove('hidden');
            offCanvas.style.animation = 'slide-in-right 0.9s ease-out forwards';
        }
    }
    private closeOffCanvas(): void{
        const offCanvas = document.getElementById('sg60OffCanvas');
         if(offCanvas){
            offCanvas.classList.add('hidden');
            offCanvas.style.animation = 'slide-out-right 0.3s ease-out forwards';

         }
    }
    private applyThemes(): void{
        (window as any).sg60Themes = {
            ...this.themes
        };
        const event = new CustomEvent('sg60ThemeChanged', {
            detail: {
                themes: {
                    ...this.themes
                }
            }
        })
        document.dispatchEvent(event);
        this.showSuccessMessage('SG60 themes applied! 🇸🇬');
        console.log('🎮 Themes applied:', this.themes)
    }
    private resetThemes(): void{
        this.themes = {
            snakeRedWhite: false,
            snakeOngLai: false,
            snakeSpeed: 'medium',
            pongRedWhite: false,
            pongOngLai: false,
            pongSpeed: 'medium',
        };
        (document.getElementById('snakeRedWhiteTheme') as HTMLInputElement).checked = false;
        (document.getElementById('snakeOngLai') as HTMLInputElement).checked = false;
        (document.getElementById('pongRedWhiteTheme') as HTMLInputElement).checked = false;
        (document.getElementById('pongOngLai') as HTMLInputElement).checked = false;

        (document.getElementById('snakeSpeedSlow') as HTMLInputElement).checked = false;
        (document.getElementById('snakeSpeedMedium') as HTMLInputElement).checked = true;
        (document.getElementById('snakeSpeedFast') as HTMLInputElement).checked = false;

        (document.getElementById('pongSpeedSlow') as HTMLInputElement).checked = false;
        (document.getElementById('pongSpeedMedium') as HTMLInputElement).checked = true;
        (document.getElementById('pongSpeedFast') as HTMLInputElement).checked = false;

        (window as any).sg60Themes = { ...this.themes };

        this.saveThemes();
        this.showSuccessMessage('Themes reset to default! 🔁');
        console.log('Themes reset');
    }
    private saveThemes():void{
        try {
            localStorage.setItem('sg60Themes', JSON.stringify(this.themes));
        } catch (e){
            console.warn('Could not save themes to localStorages');
        }
    }
    private loadThemes(): void {
        try{
            const saved = localStorage.getItem('sg60Themes');
            if(saved){
                this.themes = {
                    ...this.themes, ...JSON.parse(saved)
                };
                this.updateUIElements();

                // (document.getElementById('snakeRedWhiteTheme') as HTMLInputElement).checked = this.themes.snakeRedWhite;
                // (document.getElementById('snakeOngLai') as HTMLInputElement).checked = this.themes.snakeOngLai;
                // (document.getElementById('pongRedWhiteTheme') as HTMLInputElement).checked = this.themes.pongRedWhite;
                // (document.getElementById('pongOngLai') as HTMLInputElement).checked = this.themes.pongOngLai;

                // (document.getElementById('snakeSpeedSlow') as HTMLInputElement).checked = this.themes.snakeSpeed==='slow';
                // (document.getElementById('snakeSpeedMedium') as HTMLInputElement).checked = this.themes.snakeSpeed==='medium';
                // (document.getElementById('snakeSpeedFast') as HTMLInputElement).checked = this.themes.snakeSpeed==='fast';

                // (document.getElementById('pongSpeedSlow') as HTMLInputElement).checked = this.themes.pongSpeed==='slow';
                // (document.getElementById('pongSpeedMedium') as HTMLInputElement).checked = this.themes.pongSpeed==='medium';
                // (document.getElementById('pongSpeedFast') as HTMLInputElement).checked = this.themes.pongSpeed==='fast';

            }
        }catch(e) {
            console.warn('cannot load theme from localStorage lah!');
        }
        (window as any).sg60Themes = {...this.themes};
    }
    private updateUIElements(): void{
        const snakeRedWhiteTheme = document.getElementById('snakeRedWhiteTheme') as HTMLInputElement;
        if (snakeRedWhiteTheme){
            snakeRedWhiteTheme.checked = this.themes.snakeRedWhite;
        }
        const snakeOngLai = document.getElementById('snakeOngLai') as HTMLInputElement;
        if (snakeOngLai){
            snakeOngLai.checked = this.themes.snakeOngLai;
        }
        const pongRedWhiteTheme = document.getElementById('pongRedWhiteTheme') as HTMLInputElement;
        if (pongRedWhiteTheme){
            pongRedWhiteTheme.checked = this.themes.pongRedWhite;
        }
        const pongOngLai = document.getElementById('pongOngLai') as HTMLInputElement;
        if (pongOngLai){
            pongOngLai.checked = this.themes.pongOngLai;
        }
        const snakeSpeedSlow = document.getElementById('snakeSpeedSlow') as HTMLInputElement;
        if (snakeSpeedSlow){
            snakeSpeedSlow.checked = this.themes.snakeSpeed==='slow';
        }
        const snakeSpeedMedium = document.getElementById('snakeSpeedMedium') as HTMLInputElement;
        if (snakeSpeedMedium){
            snakeSpeedMedium.checked = this.themes.snakeSpeed==='medium';
        }
        const snakeSpeedFast = document.getElementById('snakeSpeedFast') as HTMLInputElement;
        if (snakeSpeedFast){
            snakeSpeedFast.checked = this.themes.snakeSpeed==='fast';
        }
        const pongSpeedSlow = document.getElementById('pongSpeedSlow') as HTMLInputElement;
        if (pongSpeedSlow){
            pongSpeedSlow.checked = this.themes.pongSpeed==='slow';
        }
        const pongSpeedMedium = document.getElementById('pongSpeedMedium') as HTMLInputElement;
        if (pongSpeedMedium){
            pongSpeedMedium.checked = this.themes.pongSpeed==='medium';
        }
        const pongSpeedFast = document.getElementById('pongSpeedFast') as HTMLInputElement;
        if (pongSpeedFast){
            pongSpeedFast.checked = this.themes.pongSpeed==='fast';
        }
        // (document.getElementById('snakeRedWhiteTheme') as HTMLInputElement).checked = this.themes.snakeRedWhite;
        // (document.getElementById('snakeOngLai') as HTMLInputElement).checked = this.themes.snakeOngLai;
        // (document.getElementById('pongRedWhiteTheme') as HTMLInputElement).checked = this.themes.pongRedWhite;
        // (document.getElementById('pongOngLai') as HTMLInputElement).checked = this.themes.pongOngLai;

        // (document.getElementById('snakeSpeedSlow') as HTMLInputElement).checked = this.themes.snakeSpeed==='slow';
        // (document.getElementById('snakeSpeedMedium') as HTMLInputElement).checked = this.themes.snakeSpeed==='medium';
        // (document.getElementById('snakeSpeedFast') as HTMLInputElement).checked = this.themes.snakeSpeed==='fast';

        // (document.getElementById('pongSpeedSlow') as HTMLInputElement).checked = this.themes.pongSpeed==='slow';
        // (document.getElementById('pongSpeedMedium') as HTMLInputElement).checked = this.themes.pongSpeed==='medium';
        // (document.getElementById('pongSpeedFast') as HTMLInputElement).checked = this.themes.pongSpeed==='fast';
    }
    
    
    private arrayEqual(a: string[], b: string[]) : boolean{
        return (a.length === b.length && a.every((val,i) => val ===b[i]));
    }
    private activateSecretCode(){
        if(this.isActivated)
            return;
        this.isActivated = true;
        console.log('🇸🇬 SG60 Secret Menu activated');

        const sg60Button = document.getElementById('sg60Button');
        sg60Button?.classList.remove('hidden');
        this.showActivationMsg();
    }
    private showActivationMsg(): void{
        const notification = document.createElement('div');
        notification.className = 'fixed border-white border-4 bottom-8 right-24 z-[1001] px-6 py-2 rounded-lg bg-red-600 text-white shadow-lg animate-[bounce-in_0.4s_ease-out]';
        notification.id = 'activationMsg'
        const msg = (window as any).languageManager?.translate('activationMsg') || '🇸🇬 SG60 Secret Code Unlocked! 🎉';
        notification.innerHTML = msg;

        document.body.appendChild(notification);
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
    private showSuccessMessage(message: string): void {
        const notification = document.createElement('div');
        notification.className = 'fixed border-white border-4 bottom-8 right-96 z-[1001] px-6 py-2 rounded-lg bg-red-600 text-white shadow-lg animate-[bounce-in_0.4s_ease-out]';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(()=>{
            notification.remove();
        }, 1500);
    }
}

    document.addEventListener('DOMContentLoaded', ()=> {
        (window as any).sg60SecretCode = new SG60SecretCode();
    });