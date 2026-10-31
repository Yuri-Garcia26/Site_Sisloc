type Cleanup = void | (() => void);

/**
 * Adia trabalho de seções abaixo da dobra para depois da hidratação, dividindo a tarefa longa.
 * Devolve a limpeza, pronta para ser o retorno de um useEffect.
 */
export function whenIdle(task: () => Cleanup) {
  let cleanup: Cleanup;
  const run = () => {
    cleanup = task();
  };
  const useIdle = 'requestIdleCallback' in window;
  const id = useIdle ? requestIdleCallback(run, { timeout: 1200 }) : window.setTimeout(run, 200);
  return () => {
    if (useIdle) cancelIdleCallback(id);
    else window.clearTimeout(id);
    cleanup?.();
  };
}
