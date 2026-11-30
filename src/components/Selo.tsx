import SeciBadge from './SeciBadge';
import { CONCEITOS, type ChaveConceito } from '../lib/conceitos';

/** Selo SECI padronizado de cada módulo do Integra. */
export default function Selo({ de }: { de: ChaveConceito }) {
  const c = CONCEITOS[de];
  return <SeciBadge etapas={c.etapas} conceito={c.conceito} explicacao={c.explicacao} />;
}
