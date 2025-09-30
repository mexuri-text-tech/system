import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brandName: "",
    brandMission: "",
    targetAudience: "",
    goals: "",
    description: "",
    identity: "company",
    investment: "",
    revenueGoals: "",
    onlinePresence: 5,
    priorities: [],
  });

  const [errors, setErrors] = useState({});
  const prioritiesList = ["Sales", "Visibility", "Traffic"];

  function handleChange(e) {
    const { name, value, type } = e.target;
    setFormData((p) => ({
      ...p,
      [name]: type === "number" ? value : value,
    }));
  }

  function togglePriority(val) {
    setFormData((p) => {
      const has = p.priorities.includes(val);
      return {
        ...p,
        priorities: has
          ? p.priorities.filter((x) => x !== val)
          : [...p.priorities, val],
      };
    });
  }

  function validate() {
    const e = {};
    if (!formData.brandName.trim()) e.brandName = "Brand name is required";
    if (!formData.brandMission.trim()) e.brandMission = "Brand mission is required";
    return e;
  }

  function nextStep() {
    if (step === 1) {
      const v = validate();
      setErrors(v);
      if (Object.keys(v).length) return;
    }
    setErrors({});
    setStep((s) => s + 1);
  }

  function prevStep() {
    setStep((s) => s - 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const stored = JSON.parse(localStorage.getItem("brand_submissions") || "[]");
    stored.push({ ...formData, createdAt: new Date().toISOString() });
    localStorage.setItem("brand_submissions", JSON.stringify(stored));
    alert("Form submitted and saved ✔");
  }

  // Progress percentage
  const progress = (step / 3) * 100;

  return (
    
    <div className="app-container">
      <div className="form-card">
        <div className="logo">
          <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20653.69%20127.82'%3e%3cdefs%3e%3cstyle%3e.cls-1{fill:gold;}.cls-1,.cls-3{fill-rule:evenodd;}.cls-2,.cls-3{fill:%23fff;}%3c/style%3e%3c/defs%3e%3cg%20id='Layer_2'%20data-name='Layer%202'%3e%3cg%20id='Layer_1-2'%20data-name='Layer%201'%3e%3cpath%20class='cls-1'%20d='M604.56,49.81H628.9a24.44,24.44,0,0,0,24.37-24.38V24.34A24.43,24.43,0,0,0,628.9,0h0a24.41,24.41,0,0,0-24.34,24.34Z'/%3e%3cpath%20class='cls-2'%20d='M132.72,125.19V64.8c0-11.95-7.13-20.47-17.71-20.47-11.05,0-19.1,9.12-19.1,21.28v59.58H66v-60c0-16-4.83-20.06-17.94-20.06-12,0-18.17,6.48-18.17,19.45v60.59H0V25.49H28.06V40.08c7.59-13.17,18.17-17.22,33.12-17.22,15.41,0,22.77,4.25,31.51,15.8,6.21-10.94,16.33-15.8,30.6-15.8,22.77,0,38.64,14.59,38.64,33.23v69.1Z'/%3e%3cpath%20class='cls-2'%20d='M206.55,82.23c.92,15,10.58,24.72,25.3,24.72,9.66,0,18.17-4.26,20.24-11.14h30.82c-6.9,20.46-25.53,32-49.68,32-37.72,0-56.58-18.24-56.58-54.31,0-30.8,20-50.65,54.74-50.65s53.13,19.85,53.13,59.37ZM253.7,65.61c-.46-14.79-11.5-21.88-23.23-21.88-12,0-21.85,8.1-23,21.88Z'/%3e%3cpath%20class='cls-2'%20d='M353.29,125.19l-19.78-30-19.32,30H278.31l37.95-50.86-36.8-48.84h36.11l19.09,29,19.32-29h34.73L351.22,74.33l38.64,50.86Z'/%3e%3cpath%20class='cls-2'%20d='M477,125.19v-14c-7.82,11.34-19.55,16.61-35.19,16.61-22.54,0-38.41-14.79-38.41-36.68V25.49h29.9v61.6c0,12.57,6.44,18.64,19.09,18.64,15.18,0,23.23-9.52,23.23-22.69V25.49h29.67v99.7Z'/%3e%3cpath%20class='cls-2'%20d='M524.18,125.19V25.49h28.06v12c9.9-13.38,21.4-14.59,33.59-14.59h3.91v27a56.27,56.27,0,0,0-8.28-.61c-18.4,0-27.38,8.1-27.38,24.11v51.88Z'/%3e%3cpath%20class='cls-3'%20d='M604.56,52.12h24.58c13.51,0,24.55,13.39,24.55,29.78v43.29H604.56Z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e" alt="Logo" />
        </div>
        <h1>Brand Questionnaire</h1>

        {/* Progress bar */}
        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="step-text">Step {step} of 3</p>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="form-step">
              <label>
                Brand Name *
                <input
                  name="brandName"
                  value={formData.brandName}
                  onChange={handleChange}
                />
                {errors.brandName && <span className="error">{errors.brandName}</span>}
              </label>

              <label>
                Brand Mission *
                <textarea
                  name="brandMission"
                  value={formData.brandMission}
                  onChange={handleChange}
                />
                {errors.brandMission && <span className="error">{errors.brandMission}</span>}
              </label>

              <label>
                Target Audience
                <input
                  name="targetAudience"
                  value={formData.targetAudience}
                  onChange={handleChange}
                />
              </label>

              <label>
                Goals
                <textarea
                  name="goals"
                  value={formData.goals}
                  onChange={handleChange}
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
               <label>
                Description of Brand
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </label>
              <label>
                What do you see yourself as?
                <select
                  name="identity"
                  value={formData.identity}
                  onChange={handleChange}
                >
                  <option value="company">Company</option>
                  <option value="startup">Startup</option>
                  <option value="self-employed">Self-employed</option>
                </select>
              </label>

              <label>
                Amount to invest (₦)
                <input
                  name="investment"
                  type="number"
                  value={formData.investment}
                  onChange={handleChange}
                />
              </label>

              <label>
                Revenue goals (₦)
                <input
                  name="revenueGoals"
                  type="number"
                  value={formData.revenueGoals}
                  onChange={handleChange}
                />
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="form-step">
              <label>
                Rate online presence: {formData.onlinePresence}/10
                <input
                  name="onlinePresence"
                  type="range"
                  min="0"
                  max="10"
                  value={formData.onlinePresence}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, onlinePresence: Number(e.target.value) }))
                  }
                />
              </label>

              <fieldset>
                <legend>What is important to you?</legend>
                {prioritiesList.map((p) => (
                  <label key={p} className="checkbox">
                    <input
                      type="checkbox"
                      checked={formData.priorities.includes(p)}
                      onChange={() => togglePriority(p)}
                    />
                    <span className="cb-text">{p}</span>
                  </label>
                ))}
              </fieldset>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="button-row">
            {step > 1 && (
              <button type="button" onClick={prevStep}>
                Back
              </button>
            )}
            {step < 3 && (
              <button type="button" onClick={nextStep}>
                Next
              </button>
            )}
            {step === 3 && <button type="submit">Submit</button>}
          </div>
        </form>
      </div>
    </div>
  );
}
