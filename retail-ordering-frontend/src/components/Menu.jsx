export default function Menu({ menu, addToCart }) {
  return menu.map(item => (
    <div key={item.id}>
      {item.name} - ${item.price}
      <button onClick={() => addToCart(item)}>Add</button>
    </div>
  ));
}