'use client';

// Estado compartilhado do hero: qual das 3 ISAs está em destaque.
// O palco (IsaStage) e a caixa estilo WhatsApp (WhatsAppBox) leem daqui e trocam juntos.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { PERSONAS, PERSONA_DURATION } from './personas';

type Ctx = {
  index: number;
  prev: number;
  run: number;
  select: (i: number) => void;
  reduced: boolean;
};
const PersonaCtx = createContext<Ctx>({
  index: 0,
  prev: 0,
  run: 0,
  select: () => {},
  reduced: false,
});

export function usePersona() {
  return useContext(PersonaCtx);
}

// Preferência por menos movimento, lida sem setState no efeito; no HTML estático vale "false".
const REDUCED = '(prefers-reduced-motion: reduce)';
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

export default function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState({ index: 0, prev: 0, run: 0 });
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
  const timer = useRef<number>(0);

  const select = useCallback((i: number) => {
    setState((s) => ({ index: i, prev: s.index, run: s.run + 1 }));
  }, []);

  // Troca automática a cada PERSONA_DURATION (reinicia quando o usuário escolhe uma ISA).
  useEffect(() => {
    if (reduced) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => {
        if (state.run === 0)
          select(0); // primeira exibição: começa a conversa da ISA 01
        else if (!document.hidden) select((state.index + 1) % PERSONAS.length);
        else select(state.index); // aba oculta: não avança, só reagenda
      },
      state.run === 0 ? 1300 : PERSONA_DURATION,
    );
    return () => window.clearTimeout(timer.current);
  }, [state.run, state.index, reduced, select]);

  return (
    <PersonaCtx.Provider value={{ ...state, select, reduced }}>{children}</PersonaCtx.Provider>
  );
}
