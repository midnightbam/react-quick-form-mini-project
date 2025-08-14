import { useState } from "react";
import SurveyForm from "./components/SurveyForm";
import Summary from "./components/Summary";

export default function App() {
  const [submittedData, setSubmittedData] = useState(null);

  const handleRestart = () => {
    setSubmittedData(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">แบบสำรวจความชอบภาพยนตร์</h1>
      {submittedData ? (
        <Summary data={submittedData} onRestart={handleRestart} />
      ) : (
        <SurveyForm onSubmit={setSubmittedData} />
      )}
    </div>
  );
}
