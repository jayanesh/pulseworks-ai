function WideCard(props) {    
    return(
        <>
        <div className="wide-box">
            <h1 className="wide-box-text">{props.name}</h1>
            <img src={props.image} alt="image" className="wide-box-img" />
            <h1 className="wide-box-text">{props.price}₹</h1>
        </div>
        </>
    );
}

export default WideCard;