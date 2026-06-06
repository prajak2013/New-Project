const Input = ({ label, value, onChange, type = "text", placeHolder }) => {
  return (
    <div className="form-row">
      <label className="form-label">{label}</label>
      <input className="input"
        type={type}
        placeholder={placeHolder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default Input;