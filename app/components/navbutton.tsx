
type ButtonProps = {
    text: string
}

export default function NavButton({ text }: ButtonProps) {
    return (
        <div>
            <button className="text-lg ">{text} </button>
        </div>
    )
}