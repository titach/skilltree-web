export default function MyButton({type, name, onClick, disabled}) {
    return (
        <button type={type} onClick={onClick} disabled={disabled}>
            {name}
        </button>
    )
}