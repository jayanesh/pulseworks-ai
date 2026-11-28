function LongCard(props) {    
    return(
        <>
        <div className="long-box">
            <h1 className="long-box-text">{props.name}</h1>
            <img src={props.image} alt="image" className="long-box-img" />
            <h1 className="long-box-text">Min. {props.offer}% Offer</h1>
        </div>
        </>
    );
}

export default LongCard;