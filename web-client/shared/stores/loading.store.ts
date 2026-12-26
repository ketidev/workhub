type Listener = () => void;

let activeRequests = 0;

const listeners = new Set<Listener>();

const notifyListeners = () => {
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: Listener) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => activeRequests > 0;

const getServerSnapshot = () => false;

const start = () => {
  activeRequests++;

  if (activeRequests === 1) {
    notifyListeners();
  }

  let isStopped = false;

  return () => {
    if (isStopped) return;

    isStopped = true;
    activeRequests = Math.max(0, activeRequests - 1);

    if (activeRequests === 0) {
      notifyListeners();
    }
  };
};

export const loadingStore = {
  subscribe,
  getSnapshot,
  getServerSnapshot,
  start,
};
