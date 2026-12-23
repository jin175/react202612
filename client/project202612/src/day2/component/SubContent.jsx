function SubContent(props) {
    return <>
        {props.list.map(item => {
            return <>
                <button onClick={() => {
                    props.onAlert(item.name);
                }}>
                    {item.name}
                </button>



            </>
        })}
    </>
}

export default SubContent;