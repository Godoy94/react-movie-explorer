import { Link } from 'react-router-dom'
import { StateMessage } from '../components/ShowGrid'

export function NotFoundPage() {
  return (
    <div className="container">
      <StateMessage
        icon="🧭"
        title="Página não encontrada"
        message="O endereço acessado não existe."
        action={
          <Link to="/" className="button">
            Ir para o início
          </Link>
        }
      />
    </div>
  )
}
