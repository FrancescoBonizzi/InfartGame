class Controller {
    private _pressed = false;
    private _justPressed = false;

    constructor(private readonly _target: EventTarget = window) {
        _target.addEventListener("keydown", this.downHandler);
        _target.addEventListener("keyup", this.upHandler);

        _target.addEventListener("pointerdown", this.downHandler);
        _target.addEventListener("pointerup", this.upHandler);
        // Un tocco annullato dal sistema (gesto di navigazione, notifica) non manda pointerup.
        _target.addEventListener("pointercancel", this.upHandler);

        window.addEventListener("blur", this.reset);
        document.addEventListener("visibilitychange", this.reset);
    }

    // NB: tipo ampio "Event"
    private downHandler = (_e: Event) => {
        if (!this._pressed) {
            this._pressed = true;
            this._justPressed = true;
        }
    };

    private upHandler = (_e: Event) => {
        this._pressed = false;
        this._justPressed = false;
    };

    private reset = (_e?: Event) => {
        this._pressed = false;
        this._justPressed = false;
    };

    public consumePress(): boolean {
        if (this._justPressed) {
            this._justPressed = false;
            return true;
        }
        return false;
    }

    public get isPressed(): boolean {
        return this._pressed;
    }

    // I listener stanno su window: senza dispose sopravvivono alla partita, una copia in più a ogni partita.
    public dispose() {
        this._target.removeEventListener("keydown", this.downHandler);
        this._target.removeEventListener("keyup", this.upHandler);
        this._target.removeEventListener("pointerdown", this.downHandler);
        this._target.removeEventListener("pointerup", this.upHandler);
        this._target.removeEventListener("pointercancel", this.upHandler);
        window.removeEventListener("blur", this.reset);
        document.removeEventListener("visibilitychange", this.reset);
    }
}

export default Controller;