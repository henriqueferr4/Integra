import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { EstadoVazio } from '../components/ui';

export default function NaoEncontrada({ texto }: { texto?: string }) {
  return (
    <EstadoVazio
      icone={Compass}
      titulo="Página não encontrada"
      texto={texto ?? 'O endereço acessado não existe ou o conteúdo foi removido.'}
      acao={
        <Link to="/inicio" className="btn-primario">
          Voltar ao início
        </Link>
      }
    />
  );
}
