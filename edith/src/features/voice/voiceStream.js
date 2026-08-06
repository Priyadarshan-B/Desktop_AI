export class VoiceStream {
  constructor({
    url,
    onOpen = () => {},
    onClose = () => {},
    onMessage = () => {},
    onError = () => {},
  } = {}) {
    this.url = url;
    this.socket = null;

    this.onOpen = onOpen;
    this.onClose = onClose;
    this.onMessage = onMessage;
    this.onError = onError;
  }

  connect() {
    if (!this.url) {
      throw new Error("VoiceStream URL is required.");
    }

    if (
      this.socket &&
      (this.socket.readyState === WebSocket.OPEN ||
        this.socket.readyState === WebSocket.CONNECTING)
    ) {
      return;
    }

    this.socket = new WebSocket(this.url);
    this.socket.binaryType = "arraybuffer";

    this.socket.onopen = () => {
      this.onOpen();
    };

    this.socket.onclose = (event) => {
      this.onClose(event);
    };

    this.socket.onerror = (event) => {
      this.onError(event);
    };

    this.socket.onmessage = (event) => {
      let data = event.data;

      try {
        if (typeof data === "string") {
          data = JSON.parse(data);
        }
      } catch (_) {}

      this.onMessage(data);
    };
  }

  send(data) {
    if (!this.isConnected()) return false;

    this.socket.send(data);
    return true;
  }

  sendJSON(data) {
    if (!this.isConnected()) return false;

    this.socket.send(JSON.stringify(data));
    return true;
  }

  sendAudio(blob) {
    if (!this.isConnected()) return false;

    this.socket.send(blob);
    return true;
  }

  disconnect(code = 1000, reason = "Client closed") {
    if (!this.socket) return;

    if (
      this.socket.readyState === WebSocket.OPEN ||
      this.socket.readyState === WebSocket.CONNECTING
    ) {
      this.socket.close(code, reason);
    }

    this.socket = null;
  }

  isConnected() {
    return this.socket && this.socket.readyState === WebSocket.OPEN;
  }

  getState() {
    return this.socket ? this.socket.readyState : WebSocket.CLOSED;
  }
}
