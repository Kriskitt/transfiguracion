export class InterfaceController {
  constructor(panel, message, button, motionAction, motionSkip) {
    this.panel = panel;
    this.message = message;
    this.button = button;
    this.motionAction = motionAction;
    this.motionSkip = motionSkip;
    this.finishMotion = null;
  }

  showPending(text = "Solicitando acceso a la cámara.") {
    this.panel.hidden = false;
    this.message.textContent = text;
    this.button.hidden = true;
  }

  chooseMotion(activate, pending = null) {
    this.motionSkip.hidden = false;
    return new Promise(resolve => {
      const finish = result => {
        if (this.finishMotion !== finish) return;
        this.finishMotion = null;
        for (const button of [this.motionAction, this.motionSkip]) {
          button.hidden = true;
          button.onclick = null;
        }
        resolve(result);
      };
      const wait = request => {
        this.motionAction.hidden = true;
        this.showPending("Solicitando acceso al movimiento.");
        Promise.resolve(request).then(finish);
      };
      this.finishMotion = finish;
      this.motionSkip.onclick = () => finish();
      if (pending) wait(pending);
      else {
        this.showPending("Puedes activar el movimiento del teléfono.");
        this.motionAction.hidden = false;
        this.motionAction.onclick = () => wait(activate());
      }
    });
  }

  dismissMotion() {
    this.finishMotion?.();
  }

  showRetry(text, label = "Reintentar") {
    this.panel.hidden = false;
    this.message.textContent = text;
    this.button.textContent = label;
    this.button.hidden = false;
  }

  hide() {
    this.panel.hidden = true;
    this.button.hidden = true;
    this.message.textContent = "";
  }
}
