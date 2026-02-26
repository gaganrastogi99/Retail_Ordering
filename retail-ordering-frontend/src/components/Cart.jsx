export default function Cart({ cart }) {
  return (
    <div>
      <h3>Cart</h3>
      {cart.map((i, idx) => <p key={idx}>{i.name}</p>)}
    </div>
  );
}