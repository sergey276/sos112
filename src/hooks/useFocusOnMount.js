import { useEffect, useRef } from 'react';

/**
 * Po prechode na novú obrazovku presunie fokus na jej nadpis,
 * aby používatelia klávesnice a čítačiek vedeli, že sa obsah zmenil.
 */
export function useFocusOnMount(enabled = true) {
  const ref = useRef(null);

  useEffect(() => {
    if (enabled && ref.current) {
      ref.current.focus();
    }
    // Zámerne iba pri prvom vykreslení obrazovky.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
