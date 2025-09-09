export default function StoreInfo({ details }) {
  return (
    <section className="panel">
      <h2>{details.name}</h2>
      <div>{details.address}</div>
      <div>{details.phone}</div>
      <div>
        <strong>Hours: </strong>
        {details.hours.map((h, idx) => (
          <span key={idx} className="badge">
            {h.day}: {h.open && h.close ? `${h.open} – ${h.close}` : 'Closed'}
          </span>
        ))}
      </div>
    </section>
  );
}
