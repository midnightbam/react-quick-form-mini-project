import { useState } from "react";
import TextField from "./TextField";
import RadioGroup from "./RadioGroup";
import { movies } from "../constants/movies";
import { validateSurvey } from "../utils/validation";

export default function SurveyForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    movie: "",
    comment: ""
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", movie: "", comment: "" });
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateSurvey(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded">
      <TextField
        label="ชื่อ"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
      />
      <TextField
        label="อีเมล"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
      />
      <div className="mb-2 font-medium">เลือกหนังที่คุณชอบ</div>
      <RadioGroup
        options={movies}
        name="movie"
        selected={formData.movie}
        onChange={handleChange}
        error={errors.movie}
      />
      <div className="mb-4">
        <label className="block mb-1 font-medium">ความคิดเห็น</label>
        <textarea
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          className="border rounded w-full p-2"
        />
      </div>
      <div className="flex gap-2">
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          ส่งแบบสำรวจ
        </button>
        <button type="button" onClick={handleReset} className="bg-gray-300 px-4 py-2 rounded">
          รีเซ็ต
        </button>
      </div>
    </form>
  );
}
