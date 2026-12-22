export default function List({ object, flag }) {
    return (
        <>
            {
                object.map((list, index) =>
                    <span key={index}>
                        {flag === 0 ? list.name : list} {flag === 0 ? list.progress+"%" : ""}
                    </span>
                )
            }
        </>
    )
}