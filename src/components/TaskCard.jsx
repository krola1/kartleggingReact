export default function TaskCard({ item, onDelete }) {
  return (
    <div style={{ border: "solid white" }}>
      <h3>{item}</h3>
      <button onClick={onDelete} className="button">
        delete
      </button>
    </div>
  );
}
