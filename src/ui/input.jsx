
function Input({label, type="text", state, setState}) {
  return (
        <div className="form-floating mb-3">
           <input type={type} className="form-control" placeholder={label} value={state} onChange={(e) => setState(e.target.value)} />
            <label htmlFor="floatingInput">{label}</label>
        </div>
  )
}

export default Input