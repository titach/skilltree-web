export default function List({ object, flag }) {

    return (
        <>
            <ul>
                {object.map((list, index) =>
                    <li key={index} style={{ textAlign: "left" }}>
                        {flag === 0 ? list.name : list} {flag === 0 ? list.progress + "%" : ""}
                    </li>
                )}
            </ul>
        </>
    )
}