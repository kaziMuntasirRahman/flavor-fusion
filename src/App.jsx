import { useEffect, useMemo, useState } from 'react'

const dishes = [
  { id: 1, name: 'Tomato Bruschetta', description: 'Grilled bread topped with fresh tomatoes, basil and garlic.', price: 6.5, category: 'Starters', featured: false },
  { id: 2, name: 'Crispy Chicken Wings', description: 'Golden-fried wings tossed in our signature smoky glaze.', price: 8.0, category: 'Starters', featured: false },
  { id: 3, name: 'Garden Salad', description: 'Mixed greens, cucumber, cherry tomatoes and house dressing.', price: 5.5, category: 'Starters', featured: false },
  { id: 4, name: 'Grilled Salmon', description: 'Char-grilled salmon fillet with lemon butter and seasonal vegetables.', price: 18.0, category: 'Mains', featured: true },
  { id: 5, name: 'Chicken Alfredo Pasta', description: 'Creamy Alfredo sauce, grilled chicken and parmesan over fettuccine.', price: 14.5, category: 'Mains', featured: false },
  { id: 6, name: 'Beef Burger', description: 'Flame-grilled beef patty, cheddar, lettuce and house sauce in a brioche bun.', price: 12.0, category: 'Mains', featured: false },
  { id: 7, name: 'Margherita Pizza', description: 'Wood-fired pizza with tomato, fresh mozzarella and basil.', price: 11.0, category: 'Mains', featured: true },
  { id: 8, name: 'Vegetable Biryani', description: 'Fragrant basmati rice layered with spiced vegetables and fried onions.', price: 10.5, category: 'Mains', featured: false },
  { id: 9, name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a molten centre, served with vanilla ice cream.', price: 7.0, category: 'Desserts', featured: true },
  { id: 10, name: 'Cheesecake', description: 'Classic baked cheesecake with a berry compote topping.', price: 6.5, category: 'Desserts', featured: false },
  { id: 11, name: 'Fresh Lemonade', description: 'Hand-squeezed lemons with a touch of mint and honey.', price: 3.5, category: 'Drinks', featured: false },
  { id: 12, name: 'Mango Lassi', description: 'Creamy yoghurt blended with ripe mango and a pinch of cardamom.', price: 4.0, category: 'Drinks', featured: false },
  { id: 13, name: 'Iced Coffee', description: 'Cold-brewed coffee over ice with milk and a hint of vanilla.', price: 4.5, category: 'Drinks', featured: false },
]

const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks']

const styles = {
  page: { width: '100vw', minHeight: '100vh', textAlign: 'left', backgroundColor: '#fff8f0', color: '#2b2118' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', backgroundColor: '#7c2d12', color: '#fff' },
  brand: { fontSize: '1.5rem', fontWeight: 700, margin: 0 },
  nav: { display: 'flex', gap: '1.25rem' },
  navLink: { color: '#fff', textDecoration: 'none', fontWeight: 500 },
  hero: { padding: '4rem 2rem', textAlign: 'center', backgroundColor: '#ffedd5' },
  heroTitle: { fontSize: '2.75rem', margin: '0 0 0.5rem' },
  heroText: { fontSize: '1.125rem', margin: '0 0 1.5rem', color: '#57534e' },
  heroButton: { display: 'inline-block', padding: '0.75rem 1.5rem', borderRadius: '8px', backgroundColor: '#7c2d12', color: '#fff', textDecoration: 'none', fontWeight: 600 },
  section: { padding: '2.5rem 2rem', maxWidth: '960px', margin: '0 auto' },
  sectionTitle: { fontSize: '1.75rem', margin: '0 0 1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' },
  card: { border: '1px solid #e7e5e4', borderRadius: '12px', padding: '1rem 1.25rem', backgroundColor: '#fff' },
  cardTitle: { margin: '0 0 0.25rem', fontSize: '1.125rem' },
  cardText: { margin: '0 0 0.75rem', color: '#57534e' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontWeight: 700 },
  tag: { fontSize: '0.8rem', padding: '0.15rem 0.5rem', borderRadius: '999px', backgroundColor: '#ffedd5', color: '#7c2d12' },
  controls: { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '1.5rem' },
  search: { flex: '1 1 200px', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #d6d3d1', fontSize: '1rem', fontFamily: 'inherit' },
  select: { padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid #d6d3d1', fontSize: '1rem', fontFamily: 'inherit', backgroundColor: '#fff' },
  filterButton: { padding: '0.6rem 0.9rem', borderRadius: '999px', border: '1px solid #d6d3d1', backgroundColor: '#fff', fontSize: '0.95rem', fontFamily: 'inherit', cursor: 'pointer' },
  filterButtonActive: { padding: '0.6rem 0.9rem', borderRadius: '999px', border: '1px solid #7c2d12', backgroundColor: '#7c2d12', color: '#fff', fontSize: '0.95rem', fontFamily: 'inherit', cursor: 'pointer' },
  addButton: { padding: '0.45rem 0.8rem', borderRadius: '999px', border: '1px solid #7c2d12', backgroundColor: '#7c2d12', color: '#fff', fontSize: '0.9rem', fontFamily: 'inherit', cursor: 'pointer' },
  emptyState: { textAlign: 'center', padding: '2rem', color: '#57534e', border: '1px dashed #d6d3d1', borderRadius: '12px' },
  orderRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', padding: '0.75rem 0', borderBottom: '1px solid #e7e5e4' },
  qtyButton: { width: '2rem', height: '2rem', borderRadius: '999px', border: '1px solid #d6d3d1', backgroundColor: '#fff', fontSize: '1rem', fontFamily: 'inherit', cursor: 'pointer' },
  textButton: { padding: '0.45rem 0.8rem', borderRadius: '999px', border: '1px solid #d6d3d1', backgroundColor: '#fff', fontSize: '0.9rem', fontFamily: 'inherit', cursor: 'pointer' },
  cta: { padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#7c2d12', color: '#fff' },
  footer: { padding: '1.5rem 2rem', textAlign: 'center', color: '#78716c', fontSize: '0.9rem' },
}

function DishCard({ dish, onAdd, quantityInOrder = 0 }) {
  return (
    <article style={styles.card}>
      <h3 style={styles.cardTitle}>{dish.name}</h3>
      <p style={styles.cardText}>{dish.description}</p>
      <div style={styles.cardFooter}>
        <span style={styles.price}>${dish.price.toFixed(2)}</span>
        <span style={styles.tag}>{dish.category}</span>
      </div>
      <button type="button" style={{ ...styles.addButton, marginTop: '0.75rem' }} onClick={() => onAdd(dish)}>
        {quantityInOrder > 0 ? `Add Another (${quantityInOrder} in order)` : 'Add to Order'}
      </button>
    </article>
  )
}

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState('any')
  const [order, setOrder] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('flavor-fusion-order') || '[]')
      return Array.isArray(saved) ? saved.filter((item) => dishes.some((dish) => dish.id === item.id)) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('flavor-fusion-order', JSON.stringify(order))
  }, [order])

  const addToOrder = (dish) => {
    setOrder((current) => {
      const existing = current.find((item) => item.id === dish.id)
      if (existing) {
        return current.map((item) => (item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...current, { id: dish.id, quantity: 1 }]
    })
  }

  const visibleDishes = useMemo(() => {
    const query = search.trim().toLowerCase()
    const filtered = dishes.filter((dish) => {
      const matchesQuery =
        query === '' ||
        dish.name.toLowerCase().includes(query) ||
        dish.description.toLowerCase().includes(query)
      const matchesCategory = category === 'All' || dish.category === category
      const matchesPrice = maxPrice === 'any' || dish.price <= Number(maxPrice)
      return matchesQuery && matchesCategory && matchesPrice
    })
    return [...filtered].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return Number(b.featured) - Number(a.featured)
    })
  }, [search, category, sort, maxPrice])

  const hasActiveFilters = search.trim() !== '' || category !== 'All' || maxPrice !== 'any'

  const clearFilters = () => {
    setSearch('')
    setCategory('All')
    setMaxPrice('any')
  }

  const changeQuantity = (id, delta) => {
    setOrder((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromOrder = (id) => {
    setOrder((current) => current.filter((item) => item.id !== id))
  }

  const quantityInOrder = (id) => order.find((item) => item.id === id)?.quantity || 0

  const orderLines = order
    .map((item) => ({ dish: dishes.find((dish) => dish.id === item.id), quantity: item.quantity }))
    .filter((line) => line.dish)
  const orderCount = orderLines.reduce((sum, line) => sum + line.quantity, 0)
  const orderTotal = orderLines.reduce((sum, line) => sum + line.dish.price * line.quantity, 0)

  const featuredDishes = dishes.filter((dish) => dish.featured)

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <p style={styles.brand}>FlavorFusion</p>
        <nav style={styles.nav}>
          <a style={styles.navLink} href="#menu">Menu</a>
          <a style={styles.navLink} href="#featured">Featured</a>
          <a style={styles.navLink} href="#visit">Visit Us</a>
          <a style={styles.navLink} href="#order">Order ({orderCount})</a>
        </nav>
      </header>

      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Welcome to FlavorFusion</h1>
        <p style={styles.heroText}>Fresh flavours, honest cooking and a table waiting for you.</p>
        <a style={styles.heroButton} href="#menu">Browse the Menu</a>
      </section>

      <section id="featured" style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Dishes</h2>
        <div style={styles.grid}>
          {featuredDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} onAdd={addToOrder} quantityInOrder={quantityInOrder(dish.id)} />
          ))}
        </div>
      </section>

      <section id="menu" style={styles.section}>
        <h2 style={styles.sectionTitle}>Our Menu</h2>
        <div style={styles.controls}>
          <input
            style={styles.search}
            type="search"
            placeholder="Search dishes..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search dishes"
          />
          <select
            style={styles.select}
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort dishes"
          >
            <option value="featured">Featured first</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
          <select
            style={styles.select}
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            aria-label="Maximum price"
          >
            <option value="any">Any price</option>
            <option value="5">Up to $5</option>
            <option value="10">Up to $10</option>
            <option value="15">Up to $15</option>
          </select>
        </div>
        <div style={styles.controls}>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              style={category === item ? styles.filterButtonActive : styles.filterButton}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div style={styles.controls}>
          <span>
            {visibleDishes.length} {visibleDishes.length === 1 ? 'dish' : 'dishes'} found
          </span>
          {hasActiveFilters && (
            <button type="button" style={styles.textButton} onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>
        {visibleDishes.length === 0 ? (
          <p style={styles.emptyState}>
            No dishes match your search. Try a different dish name, category or price.
          </p>
        ) : (
          <div style={styles.grid}>
            {visibleDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} onAdd={addToOrder} quantityInOrder={quantityInOrder(dish.id)} />
            ))}
          </div>
        )}
      </section>

      <section id="order" style={styles.section}>
        <h2 style={styles.sectionTitle}>Your Order</h2>
        {orderLines.length === 0 ? (
          <p style={styles.emptyState}>Your order is empty. Add a dish from the menu above.</p>
        ) : (
          <>
            {orderLines.map(({ dish, quantity }) => (
              <div key={dish.id} style={styles.orderRow}>
                <div>
                  <strong>{dish.name}</strong>
                  <div style={{ color: '#57534e' }}>${dish.price.toFixed(2)} each</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button type="button" style={styles.qtyButton} onClick={() => changeQuantity(dish.id, -1)} aria-label={`Remove one ${dish.name}`}>-</button>
                  <span>{quantity}</span>
                  <button type="button" style={styles.qtyButton} onClick={() => changeQuantity(dish.id, 1)} aria-label={`Add one ${dish.name}`}>+</button>
                </div>
                <strong>${(dish.price * quantity).toFixed(2)}</strong>
                <button type="button" style={styles.textButton} onClick={() => removeFromOrder(dish.id)} aria-label={`Remove ${dish.name} from order`}>
                  Remove
                </button>
              </div>
            ))}
            <div style={{ ...styles.orderRow, borderBottom: 'none' }}>
              <strong>Total</strong>
              <strong>${orderTotal.toFixed(2)}</strong>
            </div>
            <button type="button" style={styles.textButton} onClick={() => setOrder([])}>Clear Order</button>
          </>
        )}
      </section>

      <section id="visit" style={styles.cta}>
        <h2 style={{ margin: '0 0 0.5rem' }}>Book a Table</h2>
        <p style={{ margin: '0 0 1.5rem' }}>Reserve your table online or call us — we look forward to serving you.</p>
        <a style={{ ...styles.heroButton, backgroundColor: '#fff', color: '#7c2d12' }} href="#menu">See the Menu First</a>
      </section>

      <footer style={styles.footer}>
        <p>FlavorFusion — good food, warm welcome.</p>
        <p>Contact us at info@flavorfusion.com</p>
      </footer>
    </div>
  )
}
