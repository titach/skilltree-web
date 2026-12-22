export default function MyButton({type, name, onClick, disabled = false}) {
    return (
        <button type={type} onClick={onClick} disabled={disabled}>
            {name}
        </button>
    )
}