export function InputField({id, label, value, onChange}) {
    return (
        <div>
            <label htmlFor={id}>{label}</label>
            <input type="text" name={id} id={id} value={value} onChange={onChange} />
        </div>
    )
}