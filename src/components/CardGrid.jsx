import Card from './Card'
import styles from './CardGrid.module.css'

function CardGrid({ pokemon, onCardClick }) {
    return (
        <div className={styles.grid}>
            {pokemon.map((p) => (
                <Card
                key={p.id}
                id={p.id}
                name={p.name}
                image={p.image}
                onCardClick={onCardClick}
                 />
            ))}
        </div>
    )
}

export default CardGrid