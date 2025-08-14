export default function Summary({ data, onRestart }) {
  return (
    <div className="max-w-md mx-auto p-4 border rounded">
      <h2 className="text-lg font-bold mb-4">สรุปข้อมูล</h2>
      <p><strong>ชื่อ:</strong> {data.name}</p>
      <p><strong>อีเมล:</strong> {data.email}</p>
      <p><strong>หนังที่ชอบ:</strong> {data.movie}</p>
      {data.comment && <p><strong>ความคิดเห็น:</strong> {data.comment}</p>}
      <button onClick={onRestart} className="bg-blue-500 text-white px-4 py-2 rounded mt-4">
        เริ่มใหม่
      </button>
    </div>
  );
}
