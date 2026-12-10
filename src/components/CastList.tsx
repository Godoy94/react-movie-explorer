import type { CastMember } from '../types/tvmaze'

const MAX_CAST = 18

export function CastList({ cast }: { cast: CastMember[] }) {
  if (cast.length === 0) {
    return <p className="section-subtitle">Elenco não informado.</p>
  }

  return (
    <ul className="cast">
      {cast.slice(0, MAX_CAST).map((member, index) => {
        const photo =
          member.character.image?.medium ??
          member.person.image?.medium ??
          member.character.image?.original ??
          member.person.image?.original
        return (
          <li className="cast__item" key={`${member.person.id}-${member.character.id}-${index}`}>
            {photo ? (
              <img className="cast__photo" src={photo} alt={`Foto de ${member.person.name}`} loading="lazy" />
            ) : (
              <div className="cast__photo cast__photo--empty" aria-hidden="true">
                👤
              </div>
            )}
            <div className="cast__body">
              <div className="cast__person">{member.person.name}</div>
              <div className="cast__character">como {member.character.name}</div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
