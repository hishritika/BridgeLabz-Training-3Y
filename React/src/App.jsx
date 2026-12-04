const Card = ({ arr }) => {
    return (
        <>
            {
                arr.map((item) => (
                    <div style={{ border: '1px solid gray', width: '150px' }}>
                        <img style={{ width: '150px' }} src={item.img} alt="" />
                        <h5>{item.title}</h5>
                        <h4>Price: Rs. {item.price}</h4>
                        <p>{item.description}</p>
                    </div>
                ))
            }

        </>
    )
}

export default Card