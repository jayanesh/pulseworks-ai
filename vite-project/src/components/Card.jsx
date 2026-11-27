function Card(props) {    
    return(
        <>
        <div className="box">
            <h1 className="box-text">{props.name}</h1>
            <img src={props.image} alt="image" className="box-img" />
            <h1 className="box-text">{props.price}₹</h1>
        </div>
        </>
    );
}

export default Card;