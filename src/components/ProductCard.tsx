import TableIcon from './TableIcon.tsx'
import type { Product } from '../types.ts'

const money = (n: number) => n.toLocaleString('ru-RU') + ' ₸'

interface Props {
  product: Product
  onAdd: (product: Product) => void
}

export default function ProductCard({ product, onAdd }: Props) {
  const { name, category, price, oldPrice, size, material, color, shape, inStock, description } = product
  return (
    <article className="card">
      <div className="card__image" style={{ background: color + '33' }}>
        <TableIcon shape={shape} color={color} />
        {oldPrice && <span className="badge">−{Math.round((1 - price / oldPrice) * 100)}%</span>}
      </div>
      <div className="card__body">
        <span className="card__category">{category}</span>
        <h2 className="card__title">{name}</h2>
        <p className="card__desc">{description}</p>
        <dl className="card__specs">
          <div><dt>Размер</dt><dd>{size}</dd></div>
          <div><dt>Материал</dt><dd>{material}</dd></div>
        </dl>
        <div className="card__footer">
          <div className="price">
            <strong>{money(price)}</strong>
            {oldPrice && <s>{money(oldPrice)}</s>}
          </div>
          <button className="btn" disabled={!inStock} onClick={() => onAdd(product)}>
            {inStock ? 'В корзину' : 'Нет в наличии'}
          </button>
        </div>
      </div>
    </article>
  )
}
